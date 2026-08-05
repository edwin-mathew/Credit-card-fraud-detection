// services/mlService.ts

export interface PredictSummary {
  totalRecords: number;
  fraudCount: number;
  legitCount: number;
  fraudRate: number;
}

export interface PredictResponse {
  summary: PredictSummary;
  rows: any[];
}

export async function sendToBackend(file: File): Promise<PredictResponse> {
  const formData = new FormData();
  formData.append("file", file);

  const res = await fetch("http://localhost:8000/predict", {
    method: "POST",
    body: formData,
  });

  if (!res.ok) {
    const msg = await res.text();
    throw new Error(`Backend error ${res.status}: ${msg}`);
  }

  const data = await res.json();
  console.log("📌 Full Backend Response:", data);

  sessionStorage.setItem("nova_last_results", JSON.stringify(data));
  return data; // already structured in backend
}
