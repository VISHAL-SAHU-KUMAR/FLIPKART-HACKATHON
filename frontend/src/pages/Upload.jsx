import { useState } from "react";
import { AlertTriangle, CheckCircle2, ImageUp, Loader2 } from "lucide-react";
import { detectViolations, fileUrl, uploadImage } from "../api.js";

export default function Upload() {
  const [file, setFile] = useState(null);
  const [preview, setPreview] = useState("");
  const [uploaded, setUploaded] = useState(null);
  const [record, setRecord] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const onFile = async (event) => {
    const nextFile = event.target.files?.[0];
    if (!nextFile) return;
    setFile(nextFile);
    setPreview(URL.createObjectURL(nextFile));
    setRecord(null);
    setUploaded(null);
    setError("");
  };

  const runDetection = async () => {
    if (!file) return;
    setLoading(true);
    setError("");
    try {
      const upload = uploaded || (await uploadImage(file));
      setUploaded(upload);
      const result = await detectViolations(upload.filename);
      setRecord(result.record);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="grid gap-6 xl:grid-cols-[0.95fr_1.05fr]">
      <section className="rounded border border-slate-200 bg-white p-6 shadow-sm dark:border-white/10 dark:bg-[#181B1F]">
        <h2 className="text-xl font-black">Image Upload Module</h2>
        <label className="mt-5 grid min-h-80 cursor-pointer place-items-center rounded border-2 border-dashed border-slate-300 bg-slate-50 p-6 text-center transition hover:border-signal dark:border-white/10 dark:bg-white/5">
          <input type="file" accept="image/*" className="hidden" onChange={onFile} />
          {preview ? (
            <img src={preview} alt="Traffic preview" className="max-h-[28rem] rounded object-contain" />
          ) : (
            <div>
              <ImageUp className="mx-auto text-signal" size={42} />
              <p className="mt-4 font-bold">Upload a traffic image</p>
              <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">JPG, PNG, or WEBP frames from a traffic camera</p>
            </div>
          )}
        </label>
        <button
          onClick={runDetection}
          disabled={!file || loading}
          className="focus-ring mt-5 inline-flex w-full items-center justify-center gap-2 rounded bg-signal px-5 py-3 font-bold text-white disabled:cursor-not-allowed disabled:opacity-50"
        >
          {loading ? <Loader2 className="animate-spin" size={20} /> : <AlertTriangle size={20} />}
          Detect Violations
        </button>
        {error && <p className="mt-3 rounded bg-rose-50 p-3 text-sm font-semibold text-rose-700 dark:bg-rose-400/10 dark:text-rose-300">{error}</p>}
      </section>

      <section className="rounded border border-slate-200 bg-white p-6 shadow-sm dark:border-white/10 dark:bg-[#181B1F]">
        <h2 className="text-xl font-black">Evidence Generation</h2>
        {record ? (
          <div className="mt-5 space-y-5">
            <img src={fileUrl(record.annotated_image_url)} alt="Annotated traffic evidence" className="w-full rounded border border-slate-200 object-cover dark:border-white/10" />
            <div className="grid gap-3 sm:grid-cols-2">
              {[
                ["Vehicle Type", record.vehicle_type],
                ["Violation", record.violation_type],
                ["Plate Number", record.plate_number],
                ["Confidence", `${Math.round(record.confidence * 100)}%`],
                ["Timestamp", new Date(record.timestamp).toLocaleString()],
                ["Status", record.status],
              ].map(([label, value]) => (
                <div key={label} className="rounded bg-slate-50 p-4 dark:bg-white/5">
                  <p className="text-xs font-bold uppercase text-slate-500 dark:text-slate-400">{label}</p>
                  <p className="mt-1 font-black">{value}</p>
                </div>
              ))}
            </div>
            <a href={fileUrl(record.report_url)} target="_blank" rel="noreferrer" className="focus-ring inline-flex items-center gap-2 rounded bg-ink px-5 py-3 font-bold text-white dark:bg-signal">
              <CheckCircle2 size={20} />
              Download PDF Report
            </a>
          </div>
        ) : (
          <div className="mt-5 grid min-h-80 place-items-center rounded bg-slate-50 p-6 text-center dark:bg-white/5">
            <div>
              <AlertTriangle className="mx-auto text-amberline" size={40} />
              <p className="mt-4 font-bold">Detection output will appear here</p>
              <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">Annotated image, violation type, plate number, timestamp, and confidence score.</p>
            </div>
          </div>
        )}
      </section>
    </div>
  );
}
