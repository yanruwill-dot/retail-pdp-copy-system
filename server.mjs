import { createServer as createHttpServer } from "node:http";
import { spawn } from "node:child_process";
import { mkdir } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { createServer as createViteServer } from "vite";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const publicDir = path.join(__dirname, "public");
const generatedDir = path.join(publicDir, "generated");
const images2Script = "/Users/will/Documents/New project 3/tools/images2_generate.py";

function getPort() {
  const flagIndex = process.argv.indexOf("--port");
  if (flagIndex >= 0 && process.argv[flagIndex + 1]) return Number(process.argv[flagIndex + 1]);
  return Number(process.env.PORT || 5176);
}

function readJsonBody(req) {
  return new Promise((resolve, reject) => {
    let body = "";
    req.on("data", (chunk) => {
      body += chunk;
      if (body.length > 2_000_000) {
        req.destroy();
        reject(new Error("请求体过大"));
      }
    });
    req.on("end", () => {
      try {
        resolve(body ? JSON.parse(body) : {});
      } catch {
        reject(new Error("JSON 格式无效"));
      }
    });
    req.on("error", reject);
  });
}

function writeJson(res, statusCode, data) {
  res.writeHead(statusCode, {
    "Content-Type": "application/json; charset=utf-8",
    "Cache-Control": "no-store",
  });
  res.end(JSON.stringify(data));
}

function sanitizeText(value, fallback = "") {
  return String(value || fallback).replace(/\s+/g, " ").trim().slice(0, 800);
}

function buildImagePrompt(payload) {
  const form = payload.form || {};
  const imageInfo = payload.imageInfo || null;
  const productName = sanitizeText(form.productName, "零售商品");
  const brandName = sanitizeText(form.brandName, "零售品牌");
  const features = sanitizeText(form.features, "质感清晰、卖点明确、适合电商详情页");
  const audience = sanitizeText(form.audience, "线上零售用户");
  const channel = sanitizeText(form.channel, "电商详情页");
  const tone = sanitizeText(payload.tone, "专业可信");
  const imageSignal = imageInfo?.name
    ? `用户已上传产品参考图：${sanitizeText(imageInfo.name)}，尺寸 ${sanitizeText(`${imageInfo.width || "未知"} x ${imageInfo.height || "未知"}`)}。`
    : "用户未上传产品参考图。";

  return [
    "Create a high-resolution commercial product hero image for a retail product detail page.",
    "No Chinese text, no logos, no watermark, no fake UI labels.",
    "Use clean studio lighting, crisp edges, realistic material texture, premium ecommerce composition.",
    `Product: ${productName}. Brand context: ${brandName}.`,
    `Key selling points: ${features}.`,
    `Target audience: ${audience}. Channel: ${channel}. Copy tone: ${tone}.`,
    imageSignal,
    "Make the product visually inspectable, centered, sharp, and suitable for a first-screen product detail page hero.",
  ].join("\n");
}

function runImages2(prompt, outPath, { size = "1536x1024", quality = "high" } = {}) {
  return new Promise((resolve, reject) => {
    const child = spawn("python3", [
      images2Script,
      prompt,
      "--quality",
      quality,
      "--size",
      size,
      "--output-format",
      "png",
      "--out",
      outPath,
      "--timeout",
      "180",
    ], {
      cwd: __dirname,
      env: process.env,
      stdio: ["ignore", "pipe", "pipe"],
    });

    let stdout = "";
    let stderr = "";
    child.stdout.on("data", (chunk) => {
      stdout += chunk.toString();
    });
    child.stderr.on("data", (chunk) => {
      stderr += chunk.toString();
    });
    child.on("error", reject);
    child.on("close", (code) => {
      const raw = (stdout || stderr).trim();
      let parsed = null;
      try {
        parsed = raw ? JSON.parse(raw) : null;
      } catch {
        parsed = null;
      }
      if (code === 0 && parsed?.ok) {
        resolve(parsed);
        return;
      }
      reject(new Error(parsed?.body?.error?.message || parsed?.error || stderr || stdout || `Image2 exited with ${code}`));
    });
  });
}

async function generateWithRetry(prompt, fileNameBase) {
  const firstPath = path.join(generatedDir, `${fileNameBase}-wide.png`);
  try {
    const result = await runImages2(prompt, firstPath, { size: "1536x1024", quality: "high" });
    return { result, outPath: firstPath, fileName: `${fileNameBase}-wide.png`, retried: false };
  } catch (firstError) {
    const secondPath = path.join(generatedDir, `${fileNameBase}-square.png`);
    const result = await runImages2(prompt, secondPath, { size: "1024x1024", quality: "high" });
    return {
      result,
      outPath: secondPath,
      fileName: `${fileNameBase}-square.png`,
      retried: true,
      firstError: firstError.message,
    };
  }
}

async function start() {
  await mkdir(generatedDir, { recursive: true });
  const vite = await createViteServer({
    root: __dirname,
    server: { middlewareMode: true, host: "127.0.0.1" },
    appType: "spa",
  });

  const server = createHttpServer(async (req, res) => {
    if (req.method === "POST" && req.url === "/api/image2/generate") {
      try {
        const payload = await readJsonBody(req);
        const prompt = buildImagePrompt(payload);
        const generated = await generateWithRetry(prompt, `image2-${Date.now()}`);
        writeJson(res, 200, {
          ok: true,
          url: `/generated/${generated.fileName}`,
          path: generated.outPath,
          bytes: generated.result.bytes,
          model: generated.result.model,
          requestId: generated.result.request_id,
          retried: generated.retried,
          firstError: generated.firstError || "",
          promptSummary: prompt.slice(0, 420),
        });
      } catch (error) {
        writeJson(res, 502, {
          ok: false,
          error: error.message || "Image2 生成失败",
          boundary: "已调用本机 Image2 API 包装脚本，但接口返回失败；请检查模型权限、额度或网络。",
        });
      }
      return;
    }

    vite.middlewares(req, res);
  });

  server.listen(getPort(), "127.0.0.1", () => {
    console.log(`Retail PDP system running at http://127.0.0.1:${getPort()}/`);
  });
}

start().catch((error) => {
  console.error(error);
  process.exit(1);
});
