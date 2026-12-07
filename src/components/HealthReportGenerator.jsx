import React, { useState, useRef } from "react";
import html2canvas from "html2canvas-pro";
import { jsPDF } from "jspdf";
import { Camera, CheckCircle2, AlertTriangle, Download, Share2 } from "lucide-react";

const CHECKLIST_ITEMS = [
    { id: "glass", label: "Tempered Glass Integrity", okText: "Intact — No Cracks", warnText: "Micro-crack / Chip Noted" },
    { id: "frame", label: "Aluminum Frame & Clamps", okText: "Tight & Corrosion-Free", warnText: "Rust / Loose Clamp" },
    { id: "soiling", label: "Bird Droppings & Mineral Scale", okText: "100% Cleared", warnText: "Stubborn Hard Scale" },
    { id: "shading", label: "Shading & Obstruction Check", okText: "Clear Horizon", warnText: "Tree / Tank Shadow" },
    { id: "cabling", label: "Visible DC/AC Cabling & Conduits", okText: "Properly Routed", warnText: "Loose / Exposed Wire" },
    { id: "earthing", label: "Earthing & LA Connection", okText: "Visually Intact", warnText: "Needs Tier-2 Check" },
    { id: "inverter", label: "Inverter Display & Status LED", okText: "Normal (Green)", warnText: "Fault / Warning Code" },
];

export default function HealthReportGenerator() {
    const reportRef = useRef(null);
    const [generating, setGenerating] = useState(false);

    const [meta, setMeta] = useState({
        reportId: `SC-${new Date().getFullYear()}-${Math.floor(100 + Math.random() * 900)}`,
        date: new Date().toLocaleDateString("en-IN", { day: "2-digit", month: "short", year: "numeric" }),
        customerName: "",
        phone: "",
        address: "",
        capacityKw: "3",
        panelCount: "6",
        waterTds: "180",
        planType: "Quarterly AMC",
        technician: "Ayush Pathak",
        notes: "Soft deionized water rinse completed within thermal-safe morning window. Panels restored to peak clarity.",
        nextDue: new Date(Date.now() + 90 * 24 * 60 * 60 * 1000).toLocaleDateString("en-IN", {
            day: "2-digit",
            month: "short",
            year: "numeric",
        }),
    });

    const [checks, setChecks] = useState(
        CHECKLIST_ITEMS.reduce((acc, item) => ({ ...acc, [item.id]: "ok" }), {})
    );

    const [beforePhoto, setBeforePhoto] = useState(null);
    const [afterPhoto, setAfterPhoto] = useState(null);

    const handlePhotoUpload = (e, setter) => {
        const file = e.target.files?.[0];
        if (!file) return;
        const reader = new FileReader();
        reader.onload = () => setter(reader.result);
        reader.readAsDataURL(file);
    };

    const generatePdfBlob = async () => {
        const element = reportRef.current;
        const canvas = await html2canvas(element, {
            scale: 2,
            useCORS: true,
            backgroundColor: "#FAF9F6",
            windowWidth: 794, // Force clean A4 desktop layout even when triggered on a 390px phone
        });
        const imgData = canvas.toDataURL("image/jpeg", 0.95);
        const pdf = new jsPDF("p", "mm", "a4");
        const pdfWidth = pdf.internal.pageSize.getWidth();
        const pdfHeight = (canvas.height * pdfWidth) / canvas.width;
        pdf.addImage(imgData, "JPEG", 0, 0, pdfWidth, Math.min(pdfHeight, 297));
        return pdf;
    };

    const handleDownload = async () => {
        setGenerating(true);
        try {
            const pdf = await generatePdfBlob();
            const safeName = (meta.customerName || "Customer").replace(/\s+/g, "_");
            pdf.save(`${meta.reportId}_${safeName}_SolarHealthReport.pdf`);
        } finally {
            setGenerating(false);
        }
    };

    const handleShare = async () => {
        setGenerating(true);
        try {
            const pdf = await generatePdfBlob();
            const safeName = (meta.customerName || "Customer").replace(/\s+/g, "_");
            const fileName = `${meta.reportId}_${safeName}_SolarHealthReport.pdf`;
            const blob = pdf.output("blob");
            const file = new File([blob], fileName, { type: "application/pdf" });

            if (navigator.canShare && navigator.canShare({ files: [file] })) {
                await navigator.share({
                    title: `SuryaCare Solar Health Report (${meta.reportId})`,
                    text: `Hi ${meta.customerName || "there"}, here is your SuryaCare Solutions 10-point Solar Health Audit Report.`,
                    files: [file],
                });
            } else {
                pdf.save(fileName);
            }
        } finally {
            setGenerating(false);
        }
    };

    return (
        <div className="min-h-screen bg-[#FAF9F6] text-[#14171A] pb-24">
            {/* Mobile-First Technician Input Form */}
            <div className="max-w-xl mx-auto px-4 pt-6 space-y-5">
                <div className="flex items-center justify-between border-b border-[#E6E4DD] pb-4">
                    <div>
                        <span className="text-[11px] font-mono uppercase tracking-wider text-[#D97706] font-semibold">
                            Field Technician Console
                        </span>
                        <h1 className="text-xl font-bold tracking-tight">Solar Health Report Builder</h1>
                    </div>
                    <span className="text-xs font-mono bg-white border border-[#E6E4DD] px-2.5 py-1 rounded-full">
                        {meta.reportId}
                    </span>
                </div>

                {/* 1. Customer & Plant Details */}
                <section className="bg-white border border-[#E6E4DD] rounded-xl p-4 space-y-3">
                    <h2 className="text-xs font-mono uppercase tracking-wider text-[#575E66]">
                        1. Site & Water Metrics
                    </h2>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        <input
                            type="text"
                            placeholder="Customer Full Name"
                            value={meta.customerName}
                            onChange={(e) => setMeta({ ...meta, customerName: e.target.value })}
                            className="border border-[#E6E4DD] rounded-lg px-3 py-2 text-sm bg-[#FAF9F6]"
                        />
                        <input
                            type="text"
                            placeholder="Sector / Colony (e.g. Kharar)"
                            value={meta.address}
                            onChange={(e) => setMeta({ ...meta, address: e.target.value })}
                            className="border border-[#E6E4DD] rounded-lg px-3 py-2 text-sm bg-[#FAF9F6]"
                        />
                    </div>
                    <div className="grid grid-cols-3 gap-2">
                        <div>
                            <label className="block text-[11px] text-[#575E66] mb-1">System (kW)</label>
                            <input
                                type="number"
                                value={meta.capacityKw}
                                onChange={(e) => setMeta({ ...meta, capacityKw: e.target.value })}
                                className="w-full border border-[#E6E4DD] rounded-lg px-2.5 py-2 text-sm font-mono bg-[#FAF9F6]"
                            />
                        </div>
                        <div>
                            <label className="block text-[11px] text-[#575E66] mb-1">Panels</label>
                            <input
                                type="number"
                                value={meta.panelCount}
                                onChange={(e) => setMeta({ ...meta, panelCount: e.target.value })}
                                className="w-full border border-[#E6E4DD] rounded-lg px-2.5 py-2 text-sm font-mono bg-[#FAF9F6]"
                            />
                        </div>
                        <div>
                            <label className="block text-[11px] text-[#575E66] mb-1">Water TDS (ppm)</label>
                            <input
                                type="number"
                                value={meta.waterTds}
                                onChange={(e) => setMeta({ ...meta, waterTds: e.target.value })}
                                className="w-full border border-[#E6E4DD] rounded-lg px-2.5 py-2 text-sm font-mono bg-[#FAF9F6]"
                            />
                        </div>
                    </div>
                </section>

                {/* 2. Camera Capture (Live Camera Only via capture="environment") */}
                <section className="bg-white border border-[#E6E4DD] rounded-xl p-4 space-y-3">
                    <h2 className="text-xs font-mono uppercase tracking-wider text-[#575E66]">
                        2. Live Before & After Proof
                    </h2>
                    <div className="grid grid-cols-2 gap-3">
                        <label className="border border-dashed border-[#D97706] rounded-xl p-3 flex flex-col items-center justify-center text-center cursor-pointer bg-[#FAF9F6] min-h-[120px]">
                            {beforePhoto ? (
                                <img src={beforePhoto} alt="Before" className="h-24 w-full object-cover rounded-lg" />
                            ) : (
                                <>
                                    <Camera className="w-5 h-5 text-[#D97706] mb-1.5" />
                                    <span className="text-xs font-semibold">Capture BEFORE</span>
                                    <span className="text-[10px] text-[#575E66]">Dusty array photo</span>
                                </>
                            )}
                            <input
                                type="file"
                                accept="image/*"
                                capture="environment"
                                onChange={(e) => handlePhotoUpload(e, setBeforePhoto)}
                                className="hidden"
                            />
                        </label>

                        <label className="border border-dashed border-[#15803D] rounded-xl p-3 flex flex-col items-center justify-center text-center cursor-pointer bg-[#FAF9F6] min-h-[120px]">
                            {afterPhoto ? (
                                <img src={afterPhoto} alt="After" className="h-24 w-full object-cover rounded-lg" />
                            ) : (
                                <>
                                    <Camera className="w-5 h-5 text-[#15803D] mb-1.5" />
                                    <span className="text-xs font-semibold">Capture AFTER</span>
                                    <span className="text-[10px] text-[#575E66]">Clean glass photo</span>
                                </>
                            )}
                            <input
                                type="file"
                                accept="image/*"
                                capture="environment"
                                onChange={(e) => handlePhotoUpload(e, setAfterPhoto)}
                                className="hidden"
                            />
                        </label>
                    </div>
                </section>

                {/* 3. 7-Point Tap Inspection */}
                <section className="bg-white border border-[#E6E4DD] rounded-xl p-4 space-y-2.5">
                    <h2 className="text-xs font-mono uppercase tracking-wider text-[#575E66]">
                        3. Visual Inspection Checklist
                    </h2>
                    {CHECKLIST_ITEMS.map((item) => {
                        const isOk = checks[item.id] === "ok";
                        return (
                            <div
                                key={item.id}
                                className="flex items-center justify-between py-2 border-b border-[#E6E4DD] last:border-none gap-2"
                            >
                                <span className="text-xs font-medium">{item.label}</span>
                                <div className="flex gap-1.5 shrink-0">
                                    <button
                                        type="button"
                                        onClick={() => setChecks({ ...checks, [item.id]: "ok" })}
                                        className={`px-2.5 py-1 rounded text-[11px] font-semibold border ${isOk
                                                ? "bg-[#15803D] text-white border-[#15803D]"
                                                : "bg-[#FAF9F6] text-[#575E66] border-[#E6E4DD]"
                                            }`}
                                    >
                                        OK
                                    </button>
                                    <button
                                        type="button"
                                        onClick={() => setChecks({ ...checks, [item.id]: "warn" })}
                                        className={`px-2.5 py-1 rounded text-[11px] font-semibold border ${!isOk
                                                ? "bg-[#D97706] text-white border-[#D97706]"
                                                : "bg-[#FAF9F6] text-[#575E66] border-[#E6E4DD]"
                                            }`}
                                    >
                                        Flag
                                    </button>
                                </div>
                            </div>
                        );
                    })}
                </section>

                {/* 4. Technician Observations */}
                <section className="bg-white border border-[#E6E4DD] rounded-xl p-4 space-y-2">
                    <h2 className="text-xs font-mono uppercase tracking-wider text-[#575E66]">
                        4. Observations & Next Service
                    </h2>
                    <textarea
                        rows={2}
                        value={meta.notes}
                        onChange={(e) => setMeta({ ...meta, notes: e.target.value })}
                        className="w-full border border-[#E6E4DD] rounded-lg p-2.5 text-xs bg-[#FAF9F6]"
                    />
                </section>
            </div>

            {/* Sticky Bottom Action Bar */}
            <div className="fixed bottom-0 inset-x-0 bg-white border-t border-[#E6E4DD] p-3 z-20">
                <div className="max-w-xl mx-auto grid grid-cols-2 gap-3">
                    <button
                        type="button"
                        disabled={generating}
                        onClick={handleDownload}
                        className="flex items-center justify-center gap-2 py-3 rounded-xl border border-[#14171A] text-sm font-semibold"
                    >
                        <Download className="w-4 h-4" />
                        {generating ? "Building..." : "Save PDF"}
                    </button>
                    <button
                        type="button"
                        disabled={generating}
                        onClick={handleShare}
                        className="flex items-center justify-center gap-2 py-3 rounded-xl bg-[#D97706] text-white text-sm font-semibold"
                    >
                        <Share2 className="w-4 h-4" />
                        {generating ? "Preparing..." : "Share on WhatsApp"}
                    </button>
                </div>
            </div>

            {/* Off-Screen Fixed A4 Print Canvas (794px x 1123px) */}
            <div className="overflow-hidden h-0 w-0 pointer-events-none">
                <div
                    ref={reportRef}
                    style={{ width: "794px", minHeight: "1122px" }}
                    className="bg-[#FAF9F6] text-[#14171A] p-10 font-sans flex flex-col justify-between"
                >
                    <div>
                        {/* Header */}
                        <div className="flex justify-between items-start border-b-2 border-[#14171A] pb-5">
                            <div>
                                <div className="text-2xl font-bold tracking-tight">
                                    SuryaCare <span className="font-normal text-[#575E66]">Solutions</span>
                                </div>
                                <div className="text-xs font-mono text-[#575E66] mt-1">
                                    UDYAM-UP-23-0043421 • suryacare.in • Preventive Solar Care
                                </div>
                            </div>
                            <div className="text-right">
                                <div className="inline-block bg-[#D97706] text-white text-xs font-mono font-bold px-3 py-1 rounded">
                                    SOLAR HEALTH AUDIT REPORT
                                </div>
                                <div className="text-xs font-mono mt-1.5 text-[#14171A]">
                                    ID: {meta.reportId} • Date: {meta.date}
                                </div>
                            </div>
                        </div>

                        {/* Client & System Strip */}
                        <div className="grid grid-cols-4 gap-3 my-5 bg-white border border-[#E6E4DD] rounded-xl p-4">
                            <div>
                                <div className="text-[10px] font-mono uppercase text-[#575E66]">Customer</div>
                                <div className="text-sm font-bold mt-0.5">{meta.customerName || "Valued Homeowner"}</div>
                                <div className="text-xs text-[#575E66]">{meta.address || "Rooftop Site"}</div>
                            </div>
                            <div>
                                <div className="text-[10px] font-mono uppercase text-[#575E66]">Plant Size</div>
                                <div className="text-sm font-mono font-bold mt-0.5">{meta.capacityKw} kW</div>
                                <div className="text-xs text-[#575E66]">{meta.panelCount} Modules</div>
                            </div>
                            <div>
                                <div className="text-[10px] font-mono uppercase text-[#575E66]">Rinse Water TDS</div>
                                <div className="text-sm font-mono font-bold text-[#15803D] mt-0.5">
                                    {meta.waterTds} ppm
                                </div>
                                <div className="text-xs text-[#575E66]">Zero-Chemical Wash</div>
                            </div>
                            <div>
                                <div className="text-[10px] font-mono uppercase text-[#575E66]">Service Plan</div>
                                <div className="text-sm font-bold mt-0.5">{meta.planType}</div>
                                <div className="text-xs text-[#575E66]">Tech: {meta.technician}</div>
                            </div>
                        </div>

                        {/* Before & After Photo Proof */}
                        <div className="mb-5">
                            <div className="text-xs font-mono uppercase tracking-wider text-[#575E66] mb-2">
                                1. Timestamped Visual Proof ({meta.date})
                            </div>
                            <div className="grid grid-cols-2 gap-4">
                                <div className="bg-white border border-[#E6E4DD] rounded-xl p-3">
                                    <div className="text-[11px] font-mono font-bold text-[#D97706] mb-2">
                                        BEFORE CLEANING
                                    </div>
                                    <div className="h-44 bg-[#F3F1EC] rounded-lg overflow-hidden flex items-center justify-center">
                                        {beforePhoto ? (
                                            <img src={beforePhoto} alt="Before" className="w-full h-full object-cover" />
                                        ) : (
                                            <span className="text-xs text-[#575E66]">Photo Captured On-Site</span>
                                        )}
                                    </div>
                                </div>
                                <div className="bg-white border border-[#E6E4DD] rounded-xl p-3">
                                    <div className="text-[11px] font-mono font-bold text-[#15803D] mb-2">
                                        AFTER DEIONIZED SOFT WASH
                                    </div>
                                    <div className="h-44 bg-[#F3F1EC] rounded-lg overflow-hidden flex items-center justify-center">
                                        {afterPhoto ? (
                                            <img src={afterPhoto} alt="After" className="w-full h-full object-cover" />
                                        ) : (
                                            <span className="text-xs text-[#575E66]">Photo Captured On-Site</span>
                                        )}
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Inspection Table */}
                        <div className="mb-5">
                            <div className="text-xs font-mono uppercase tracking-wider text-[#575E66] mb-2">
                                2. Non-Invasive Mechanical & Visual Audit
                            </div>
                            <div className="bg-white border border-[#E6E4DD] rounded-xl overflow-hidden">
                                {CHECKLIST_ITEMS.map((item, idx) => {
                                    const isOk = checks[item.id] === "ok";
                                    return (
                                        <div
                                            key={item.id}
                                            className={`flex items-center justify-between px-4 py-2.5 text-xs ${idx !== CHECKLIST_ITEMS.length - 1 ? "border-b border-[#E6E4DD]" : ""
                                                }`}
                                        >
                                            <span className="font-medium text-[#14171A]">{item.label}</span>
                                            <span
                                                className={`inline-flex items-center gap-1.5 font-mono font-semibold ${isOk ? "text-[#15803D]" : "text-[#D97706]"
                                                    }`}
                                            >
                                                {isOk ? (
                                                    <>
                                                        <CheckCircle2 className="w-3.5 h-3.5" /> {item.okText}
                                                    </>
                                                ) : (
                                                    <>
                                                        <AlertTriangle className="w-3.5 h-3.5" /> {item.warnText}
                                                    </>
                                                )}
                                            </span>
                                        </div>
                                    );
                                })}
                            </div>
                        </div>

                        {/* Technician Summary */}
                        <div className="bg-white border border-[#E6E4DD] rounded-xl p-4">
                            <div className="flex justify-between items-center mb-1.5">
                                <span className="text-xs font-mono uppercase text-[#575E66]">
                                    3. Technician Notes & Recommendation
                                </span>
                                <span className="text-xs font-mono font-bold text-[#15803D]">
                                    Next Recommended Visit: {meta.nextDue}
                                </span>
                            </div>
                            <p className="text-xs text-[#14171A] leading-relaxed">{meta.notes}</p>
                        </div>
                    </div>

                    {/* Footer Disclaimer */}
                    <div className="border-t border-[#E6E4DD] pt-3 text-[10px] text-[#575E66] flex justify-between">
                        <span>
                            Disclaimer: Non-invasive external cleaning & visual audit only. Pre-existing faults noted prior to wash remain outside service liability.
                        </span>
                        <span className="font-mono shrink-0 ml-4">suryacare.in</span>
                    </div>
                </div>
            </div>
        </div>
    );
}