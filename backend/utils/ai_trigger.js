import { spawn } from "child_process";

export const runAIModel = (filePath) => {
  return new Promise((resolve, reject) => {
    const pythonProcess = spawn("python", ["./ai_model/predict.py", filePath]);

    let output = "";

    pythonProcess.stdout.on("data", (data) => {
      output += data.toString();
    });

    pythonProcess.stderr.on("data", (data) => {
      console.error("AI model error:", data.toString());
    });

    pythonProcess.on("close", (code) => {
      if (code === 0) resolve(output.trim());
      else reject("AI model process exited with code " + code);
    });
  });
};
