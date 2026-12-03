"use client";

import { useState } from "react";
import { ArrowRight, Leaf, LoaderCircle, AlertCircle, CheckCircle2 } from "lucide-react";

export default function ProductForm() {
  const [formData, setFormData] = useState({
    product: "",
    rawMaterial: "",
    scale: "Small Scale",
    objective: "",
  });
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  function handleChange(event) {
    const { name, value } = event.target;
    setFormData((previousData) => ({ ...previousData, [name]: value }));
  }

  async function handleSubmit(event) {
    event.preventDefault();
    setLoading(true);
    setError("");
    setResult(null);

    try {
      const response = await fetch("/api/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      const data = await response.json().catch(() => ({}));
      if (!response.ok) {
        throw new Error(data.error || `Request failed (${response.status})`);
      }
      if (!data.stages || !Array.isArray(data.stages)) {
        throw new Error("The AI returned an unexpected response. Please try again.");
      }
      setResult(data);
    } catch (err) {
      setError(err.message || "Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <section id="generator" className="bg-[#f7f8f2] px-6 py-20">
      <div className="mx-auto max-w-4xl">
        <div className="mb-10 text-center">
          <div className="mb-5 inline-flex items-center gap-2 rounded-full bg-green-100 px-4 py-2 text-sm text-green-800">
            <Leaf size={16} /> Smart Food Processing
          </div>
          <h2 className="text-3xl font-bold text-gray-900 md:text-4xl">
            What do you want to produce?
          </h2>
          <p className="mt-3 text-gray-600">
            Enter your product details to generate an AI-powered educational workflow.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6 rounded-2xl border border-gray-200 bg-white p-7 shadow-sm md:p-10">
          <div>
            <label htmlFor="product" className="mb-2 block text-sm font-semibold text-gray-800">Food Product Name</label>
            <input id="product" type="text" name="product" value={formData.product} onChange={handleChange} placeholder="Example: Mango Juice" required maxLength={100} className="w-full rounded-lg border border-gray-300 p-3 outline-none focus:ring-2 focus:ring-green-600" />
          </div>

          <div>
            <label htmlFor="rawMaterial" className="mb-2 block text-sm font-semibold text-gray-800">Main Raw Material</label>
            <input id="rawMaterial" type="text" name="rawMaterial" value={formData.rawMaterial} onChange={handleChange} placeholder="Example: Fresh mango" required maxLength={200} className="w-full rounded-lg border border-gray-300 p-3 outline-none focus:ring-2 focus:ring-green-600" />
          </div>

          <div>
            <label htmlFor="scale" className="mb-2 block text-sm font-semibold text-gray-800">Production Scale</label>
            <select id="scale" name="scale" value={formData.scale} onChange={handleChange} className="w-full rounded-lg border border-gray-300 p-3 outline-none focus:ring-2 focus:ring-green-600">
              <option>Small Scale</option>
              <option>Medium Scale</option>
              <option>Large Scale</option>
            </select>
          </div>

          <div>
            <label htmlFor="objective" className="mb-2 block text-sm font-semibold text-gray-800">Main Objective</label>
            <textarea id="objective" name="objective" value={formData.objective} onChange={handleChange} placeholder="Example: Reduce processing waste and improve sustainability." rows={3} maxLength={500} className="w-full rounded-lg border border-gray-300 p-3 outline-none focus:ring-2 focus:ring-green-600" />
          </div>

          {error && (
            <div role="alert" className="flex items-start gap-2 rounded-lg border border-red-200 bg-red-50 p-4 text-sm text-red-700">
              <AlertCircle size={18} className="mt-0.5 shrink-0" /> {error}
            </div>
          )}

          <button type="submit" disabled={loading} className="flex w-full items-center justify-center gap-2 rounded-lg bg-green-800 py-4 font-semibold text-white transition hover:bg-green-900 disabled:cursor-not-allowed disabled:opacity-70">
            {loading ? <><LoaderCircle size={18} className="animate-spin" /> Generating workflow...</> : <>Generate Processing Workflow <ArrowRight size={18} /></>}
          </button>
          <p className="text-center text-xs text-gray-500">Generation may take a few seconds. Do not use AI output as a substitute for validated food-safety procedures.</p>
        </form>

        {result && (
          <section aria-live="polite" className="mt-10 rounded-2xl border border-green-200 bg-white p-6 shadow-sm md:p-8">
            <div className="mb-6 flex items-center gap-2 text-green-800">
              <CheckCircle2 size={22} />
              <span className="text-sm font-semibold">Workflow generated</span>
            </div>
            <h3 className="text-2xl font-bold text-[#174b35]">{result.productName || formData.product}</h3>
            {result.introduction && <p className="mt-3 leading-7 text-gray-600">{result.introduction}</p>}

            <h4 className="mb-4 mt-8 text-xl font-bold text-gray-900">Processing Workflow</h4>
            <div className="space-y-4">
              {result.stages.map((stage, index) => (
                <article key={`${stage.stage || "stage"}-${index}`} className="rounded-xl border border-gray-200 p-5">
                  <div className="flex items-start gap-3">
                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-green-800 text-sm font-bold text-white">{index + 1}</span>
                    <div className="min-w-0">
                      <h5 className="font-bold text-green-900">{stage.stage || `Stage ${index + 1}`}</h5>
                      {stage.purpose && <p className="mt-2 text-sm leading-6 text-gray-700"><strong>Purpose:</strong> {stage.purpose}</p>}
                      {stage.equipment && <p className="mt-2 text-sm leading-6 text-gray-700"><strong>Equipment:</strong> {stage.equipment}</p>}
                      {stage.qualityCheck && <p className="mt-2 text-sm leading-6 text-gray-700"><strong>Quality checkpoint:</strong> {stage.qualityCheck}</p>}
                    </div>
                  </div>
                </article>
              ))}
            </div>

            {Array.isArray(result.wasteUtilization) && result.wasteUtilization.length > 0 && (
              <>
                <h4 className="mb-3 mt-8 text-xl font-bold text-gray-900">Waste Utilization Ideas</h4>
                <ul className="list-disc space-y-2 pl-6 text-sm leading-6 text-gray-700">{result.wasteUtilization.map((item, i) => <li key={i}>{item}</li>)}</ul>
              </>
            )}

            {Array.isArray(result.sustainabilityTips) && result.sustainabilityTips.length > 0 && (
              <>
                <h4 className="mb-3 mt-8 text-xl font-bold text-gray-900">Sustainability Ideas</h4>
                <ul className="list-disc space-y-2 pl-6 text-sm leading-6 text-gray-700">{result.sustainabilityTips.map((item, i) => <li key={i}>{item}</li>)}</ul>
              </>
            )}

            <p className="mt-8 border-t pt-4 text-xs leading-5 text-gray-500">
              Educational information only. This AI-generated overview is not a validated manufacturing specification or food-safety plan. Confirm process design, legal requirements and critical limits with qualified food technologists and applicable standards.
            </p>
          </section>
        )}
      </div>
    </section>
  );
}
