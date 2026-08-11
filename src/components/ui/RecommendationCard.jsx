import React, { useState, useEffect } from "react";
import { createPortal } from "react-dom";
import Badge from "./Badge.jsx";
import Modal from "./Modal.jsx";

// Simple internal toast function/component
function SimpleToast({ message, onUndo, visible, onClose }) {
  useEffect(() => {
    if (visible) {
      const timer = setTimeout(() => {
        onClose();
      }, 4000);
      return () => clearTimeout(timer);
    }
  }, [visible, onClose]);

  if (!visible) return null;

  return createPortal(
    <div className="fixed bottom-4 left-1/2 -translate-x-1/2 z-[100] animate-in slide-in-from-bottom-5 fade-in duration-300">
      <div className="bg-ink text-white px-4 py-2.5 rounded-lg shadow-lg flex items-center gap-3 text-sm font-medium">
        <span>{message}</span>
        {onUndo && (
          <>
            <div className="w-px h-4 bg-white/20" />
            <button
              onClick={onUndo}
              className="text-blue hover:text-white transition-colors underline-offset-2 hover:underline"
            >
              Undo
            </button>
          </>
        )}
      </div>
    </div>,
    document.body
  );
}

export default function RecommendationCard({
  title,
  description,
  category, // e.g. "Tax", "AR", "Payroll"
  categoryTone = "blue", // Badge tone for category
  linkedDataStr, // e.g. "Corporate Tax — Sep 15, ₹16 Cr, Med risk"
  whyRecommended,
  impactIfApproved,
  impactIfRejected,
  onApprove,
  onReject,
  onReview,
}) {
  const [modalOpen, setModalOpen] = useState(false);
  const [status, setStatus] = useState("pending"); // "pending", "approved", "rejected", "review"
  const [toastMessage, setToastMessage] = useState("");
  const [showToast, setShowToast] = useState(false);
  const [lastAction, setLastAction] = useState(null);

  const triggerToast = (msg, action) => {
    setToastMessage(msg);
    setLastAction(action);
    setShowToast(true);
  };

  const handleApprove = (e) => {
    e.stopPropagation();
    setStatus("approved");
    triggerToast(`Approved: ${title}`, "approve");
    setModalOpen(false);
    if (onApprove) onApprove();
  };

  const handleReject = (e) => {
    e.stopPropagation();
    setStatus("rejected");
    triggerToast(`Rejected: ${title}`, "reject");
    setModalOpen(false);
    if (onReject) onReject();
  };

  const handleReview = (e) => {
    e.stopPropagation();
    setStatus("review");
    setModalOpen(false);
    if (onReview) onReview();
  };

  const handleUndo = () => {
    if (lastAction === "reject") {
      setStatus("pending");
      setShowToast(false);
    }
    // Could also support undoing "approve", but typically approve is a hard commit.
    // If we want to support undoing approve too:
    if (lastAction === "approve") {
      setStatus("pending");
      setShowToast(false);
    }
  };

  // If rejected, don't show the card at all (or show it greyed out). The prompt says:
  // "removes/greys out the card" for approve. "dismisses the card (with an undo option)" for reject.
  if (status === "rejected" && !showToast) return null; // Fully removed once toast is gone
  if (status === "rejected") {
    // Return empty placeholder while toast is visible so layout doesn't completely shift immediately,
    // or just return null but we might lose the Toast since it's child. We portal it though.
    // Actually returning null might unmount Toast if we rely on it being inside.
    return <SimpleToast message={toastMessage} visible={showToast} onClose={() => setShowToast(false)} onUndo={handleUndo} />;
  }

  const isApproved = status === "approved";

  return (
    <>
      <SimpleToast
        message={toastMessage}
        visible={showToast}
        onClose={() => setShowToast(false)}
        onUndo={lastAction === "reject" || lastAction === "approve" ? handleUndo : null}
      />

      <div
        onClick={() => !isApproved && setModalOpen(true)}
        className={`flex-1 min-w-[280px] bg-white border border-line rounded-[12px] p-4 flex flex-col justify-between transition-all ${
          isApproved ? "opacity-50 grayscale pointer-events-none" : "hover:border-mut cursor-pointer"
        }`}
      >
        <div>
          <div className="flex justify-between items-start gap-2 mb-2">
            <h3 className="font-semibold text-[14px] text-ink leading-snug">{title}</h3>
            {category && (
              <Badge tone={categoryTone} className="shrink-0 mt-0.5">
                {category}
              </Badge>
            )}
          </div>
          <p className="text-[12px] text-mut leading-[1.5] mb-4">
            {description}
          </p>
          {status === "review" && !isApproved && (
            <div className="mb-3">
              <Badge tone="purple" className="inline-flex">Under review</Badge>
            </div>
          )}
        </div>

        <div className="flex items-center gap-2 mt-auto pt-2 border-t border-line/50">
          <button
            type="button"
            onClick={handleApprove}
            className="flex-1 px-3 py-1.5 rounded-md bg-green text-white text-[12px] font-medium hover:opacity-90 transition-opacity text-center"
          >
            Approve
          </button>
          <button
            type="button"
            onClick={handleReject}
            className="flex-1 px-3 py-1.5 rounded-md border border-red/20 text-red bg-red/5 text-[12px] font-medium hover:bg-red/10 transition-colors text-center"
          >
            Reject
          </button>
          <button
            type="button"
            onClick={handleReview}
            className="flex-1 px-3 py-1.5 rounded-md border border-line bg-white text-ink text-[12px] font-medium hover:bg-card transition-colors text-center"
          >
            Review
          </button>
        </div>
      </div>

      <Modal isOpen={modalOpen} onClose={() => setModalOpen(false)} title="Recommendation Details">
        <div className="space-y-5 text-[13px]">
          <div>
            <h4 className="font-semibold text-ink mb-1 text-[14px]">{title}</h4>
            <div className="text-mut">{linkedDataStr}</div>
          </div>
          
          <div className="bg-card p-3 rounded-lg border border-line">
            <h5 className="font-semibold text-ink mb-1">Why this was recommended</h5>
            <p className="text-mut leading-relaxed">{whyRecommended}</p>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div className="border border-green/20 bg-green/5 p-3 rounded-lg">
              <h5 className="font-semibold text-green mb-1">Impact if approved</h5>
              <p className="text-ink leading-relaxed">{impactIfApproved}</p>
            </div>
            <div className="border border-red/20 bg-red/5 p-3 rounded-lg">
              <h5 className="font-semibold text-red mb-1">Impact if rejected</h5>
              <p className="text-ink leading-relaxed">{impactIfRejected}</p>
            </div>
          </div>

          <div className="flex items-center gap-2 pt-4 border-t border-line mt-4">
            <button
              type="button"
              onClick={handleApprove}
              className="flex-1 px-4 py-2 rounded-md bg-green text-white font-medium hover:opacity-90 transition-opacity text-center"
            >
              Approve Action
            </button>
            <button
              type="button"
              onClick={handleReject}
              className="flex-1 px-4 py-2 rounded-md border border-red/20 text-red bg-red/5 font-medium hover:bg-red/10 transition-colors text-center"
            >
              Reject
            </button>
            <button
              type="button"
              onClick={handleReview}
              className="flex-1 px-4 py-2 rounded-md border border-line bg-white text-ink font-medium hover:bg-card transition-colors text-center"
            >
              Send for Review
            </button>
          </div>
        </div>
      </Modal>
    </>
  );
}
