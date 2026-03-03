import { useState } from "react";
import { FileDown } from "lucide-react";

const CreateFIR = () => {
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({
    complaint: "",
    date: "",
    time: "",
    location: "",
    complainant: "",
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div>
      <h1 className="text-2xl font-bold text-brown-dark mb-6">Create FIR</h1>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Form */}
        <div className="bg-card border rounded-xl p-6">
          <h2 className="text-lg font-semibold text-brown-dark mb-4">Complaint Details</h2>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-sm font-medium mb-1.5">Complaint</label>
              <textarea
                name="complaint"
                value={form.complaint}
                onChange={handleChange}
                rows={4}
                className="w-full border rounded-md px-3 py-2.5 text-sm bg-background focus:outline-none focus:ring-2 focus:ring-ring resize-none"
                placeholder="Describe the complaint in detail..."
              />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium mb-1.5">Date</label>
                <input type="date" name="date" value={form.date} onChange={handleChange}
                  className="w-full border rounded-md px-3 py-2.5 text-sm bg-background focus:outline-none focus:ring-2 focus:ring-ring" />
              </div>
              <div>
                <label className="block text-sm font-medium mb-1.5">Time</label>
                <input type="time" name="time" value={form.time} onChange={handleChange}
                  className="w-full border rounded-md px-3 py-2.5 text-sm bg-background focus:outline-none focus:ring-2 focus:ring-ring" />
              </div>
            </div>
            <div>
              <label className="block text-sm font-medium mb-1.5">Location</label>
              <input type="text" name="location" value={form.location} onChange={handleChange}
                className="w-full border rounded-md px-3 py-2.5 text-sm bg-background focus:outline-none focus:ring-2 focus:ring-ring"
                placeholder="Incident location" />
            </div>
            <div>
              <label className="block text-sm font-medium mb-1.5">Complainant Name</label>
              <input type="text" name="complainant" value={form.complainant} onChange={handleChange}
                className="w-full border rounded-md px-3 py-2.5 text-sm bg-background focus:outline-none focus:ring-2 focus:ring-ring"
                placeholder="Full name" />
            </div>
            <button type="submit"
              className="w-full bg-brown-primary text-primary-foreground py-2.5 rounded-md text-sm font-semibold hover:opacity-90 transition-opacity">
              Analyze & Generate FIR
            </button>
          </form>
        </div>

        {/* AI Result */}
        {submitted && (
          <div className="space-y-6">
            <div className="bg-card border rounded-xl p-6">
              <h2 className="text-lg font-semibold text-brown-dark mb-4">AI Analysis Result</h2>
              <div className="space-y-4">
                <div>
                  <span className="text-xs font-medium text-muted-foreground">Crime Category</span>
                  <div className="mt-1">
                    <span className="bg-red-deep text-primary-foreground text-xs font-semibold px-3 py-1 rounded-full">Theft</span>
                  </div>
                </div>
                <div>
                  <span className="text-xs font-medium text-muted-foreground">Applicable IPC Sections</span>
                  <div className="flex gap-2 mt-1 flex-wrap">
                    {["Section 379", "Section 380", "Section 411"].map((s) => (
                      <span key={s} className="bg-brown-primary/10 text-brown-dark text-xs font-medium px-3 py-1 rounded-full">{s}</span>
                    ))}
                  </div>
                </div>
                <div>
                  <span className="text-xs font-medium text-muted-foreground">Confidence</span>
                  <div className="w-full bg-secondary rounded-full h-2.5 mt-2">
                    <div className="bg-brown-primary h-2.5 rounded-full" style={{ width: "87%" }} />
                  </div>
                  <span className="text-xs text-muted-foreground mt-1 inline-block">87% confidence</span>
                </div>
                <div>
                  <span className="text-xs font-medium text-muted-foreground">Explanation</span>
                  <p className="text-sm text-foreground mt-1 leading-relaxed">
                    The complaint describes unauthorized taking of movable property, which falls under Section 379 IPC (Theft). Related sections 380 and 411 are also applicable based on the context.
                  </p>
                </div>
              </div>
            </div>

            <div className="bg-card border rounded-xl p-6">
              <h2 className="text-lg font-semibold text-brown-dark mb-4">FIR Draft Preview</h2>
              <div className="space-y-3 text-sm">
                <div className="flex gap-2"><span className="font-medium w-28 shrink-0">FIR No:</span><span>FIR-2024-011</span></div>
                <div className="flex gap-2"><span className="font-medium w-28 shrink-0">Date:</span><span>{form.date || "—"}</span></div>
                <div className="flex gap-2"><span className="font-medium w-28 shrink-0">Time:</span><span>{form.time || "—"}</span></div>
                <div className="flex gap-2"><span className="font-medium w-28 shrink-0">Location:</span><span>{form.location || "—"}</span></div>
                <div className="flex gap-2"><span className="font-medium w-28 shrink-0">Complainant:</span><span>{form.complainant || "—"}</span></div>
                <div className="flex gap-2"><span className="font-medium w-28 shrink-0">Category:</span><span>Theft</span></div>
                <div className="flex gap-2"><span className="font-medium w-28 shrink-0">IPC Sections:</span><span>379, 380, 411</span></div>
                <div className="border-t pt-3 mt-3">
                  <span className="font-medium">Complaint:</span>
                  <p className="text-muted-foreground mt-1">{form.complaint || "—"}</p>
                </div>
              </div>
              <button className="mt-4 flex items-center gap-2 bg-brown-dark text-primary-foreground px-5 py-2 rounded-md text-sm font-medium hover:opacity-90 transition-opacity">
                <FileDown className="h-4 w-4" />
                Download PDF
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default CreateFIR;
