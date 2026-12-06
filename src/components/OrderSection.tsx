import React, { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import {
  AlertCircle,
  CheckCircle2,
  Copy,
  Download,
  ExternalLink,
  Loader2,
  MessageCircle,
  Trash2,
  Upload,
} from 'lucide-react';
import { DESIGN_TYPE_OPTIONS, PricingTier } from '../data/nowaehData';
import { MotionAnchor, MotionButton } from './MotionButtons';
import {
  OrderSummaryPayload,
  generateRequestNumber,
  getOrderWhatsAppUrl,
} from '../utils/whatsapp';
import {
  ReferenceImageItem,
  ReferenceUploadSection,
} from './ReferenceUploadSection';

export interface OrderPrefill {
  designType?: string;
  colorPreference?: string;
  details?: string;
  packageChoice?: PricingTier['name'];
  referenceFileName?: string;
}

interface OrderSectionProps {
  prefill?: OrderPrefill | null;
}

export const OrderSection: React.FC<OrderSectionProps> = ({ prefill }) => {
  const [name, setName] = useState('');
  const [whatsapp, setWhatsapp] = useState('');
  const [email, setEmail] = useState('');
  const [designType, setDesignType] = useState(DESIGN_TYPE_OPTIONS[0]);
  const [customDesignType, setCustomDesignType] = useState('');
  const [purpose, setPurpose] = useState('');
  const [eventDate, setEventDate] = useState('');
  const [deliveryDate, setDeliveryDate] = useState('');
  const [colorPreferences, setColorPreferences] = useState('');
  const [details, setDetails] = useState('');
  const [packageChoice, setPackageChoice] = useState<PricingTier['name']>('Standard Design');
  const [notes, setNotes] = useState('');
  const [uploadedFile, setUploadedFile] = useState<{ name: string; previewUrl?: string } | null>(
    null
  );

  // Reference Image & Description State
  const [referenceImages, setReferenceImages] = useState<ReferenceImageItem[]>([]);
  const [referenceDescription, setReferenceDescription] = useState('');

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submittedOrder, setSubmittedOrder] = useState<OrderSummaryPayload | null>(null);
  const [copiedUrl, setCopiedUrl] = useState<string | null>(null);

  useEffect(() => {
    if (!prefill) return;
    if (prefill.designType) {
      if (DESIGN_TYPE_OPTIONS.includes(prefill.designType)) {
        setDesignType(prefill.designType);
        setCustomDesignType('');
      } else {
        setDesignType('Other Custom Design');
        setCustomDesignType(prefill.designType);
      }
    }
    if (prefill.colorPreference) setColorPreferences(prefill.colorPreference);
    if (prefill.details) setDetails(prefill.details);
    if (prefill.packageChoice) setPackageChoice(prefill.packageChoice);
    if (prefill.referenceFileName) {
      setUploadedFile({ name: prefill.referenceFileName });
    }
  }, [prefill]);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (file.type.startsWith('image/')) {
      const reader = new FileReader();
      reader.onload = () => {
        setUploadedFile({ name: file.name, previewUrl: String(reader.result) });
      };
      reader.readAsDataURL(file);
    } else {
      setUploadedFile({ name: file.name });
    }
  };

  const isUploadingReferences = referenceImages.some(
    (img) => img.uploadStatus === 'uploading'
  );

  const validate = () => {
    const nextErrors: Record<string, string> = {};
    if (!name.trim()) nextErrors.name = 'Please enter your name.';
    const digits = whatsapp.replace(/\D/g, '');
    if (digits.length < 7) nextErrors.whatsapp = 'Please enter a valid WhatsApp number.';
    if (!email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    if (!details.trim()) {
      nextErrors.details = 'Please describe the text or visual details for your design.';
    }
    if (isUploadingReferences) {
      nextErrors.references = 'Please wait a moment while your reference image link finishes preparing.';
    }
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    const resolvedType =
      designType === 'Other Custom Design' && customDesignType.trim()
        ? customDesignType.trim()
        : designType;

    const readyReferenceUrls = referenceImages
      .map((img) => img.remoteUrl)
      .filter((u): u is string => Boolean(u));

    setSubmittedOrder({
      requestNumber: generateRequestNumber(),
      name: name.trim(),
      whatsapp: whatsapp.trim(),
      email: email.trim(),
      designType: resolvedType,
      purpose: purpose.trim(),
      eventDate,
      deliveryDate,
      colorPreferences: colorPreferences.trim(),
      details: details.trim(),
      packageChoice,
      notes: notes.trim(),
      referenceImageUrls: readyReferenceUrls,
      referenceDescription: referenceDescription.trim(),
      assetFileName: uploadedFile?.name,
    });
  };

  const handleCopyLink = async (url: string) => {
    try {
      await navigator.clipboard.writeText(url);
      setCopiedUrl(url);
      setTimeout(() => setCopiedUrl(null), 2200);
    } catch {
      // Clipboard API unavailable
    }
  };

  const inputBase =
    'w-full rounded-lg bg-[#211F24] border border-[#F1EAE4]/12 px-3.5 py-2.5 text-sm text-[#F1EAE4] placeholder:text-[#B8AFB5]/50 focus:outline-none focus:border-[#B88C9A] transition-colors';

  if (submittedOrder) {
    const waUrl = getOrderWhatsAppUrl(submittedOrder);
    const hasUploadedRefs = referenceImages.length > 0;

    return (
      <section className="py-14 lg:py-20">
        <div className="max-w-3xl mx-auto px-4 sm:px-6">
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
            className="rounded-2xl bg-[#302B32] border border-[#B88C9A]/45 p-6 sm:p-10 shadow-xl shadow-black/30"
          >
            <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
              <div className="flex items-center gap-3">
                <CheckCircle2 className="w-7 h-7 text-[#B88C9A]" />
                <span className="text-xs uppercase tracking-[0.2em] text-[#D9C9B8]">
                  Request Prepared
                </span>
              </div>
              <span className="font-mono-tabular text-xs text-[#D9C9B8]">
                {submittedOrder.requestNumber}
              </span>
            </div>

            <h1 className="font-display text-3xl sm:text-4xl font-medium text-[#F1EAE4] mb-3">
              Thank you, {submittedOrder.name}
            </h1>
            <p className="text-sm text-[#B8AFB5] leading-relaxed mb-6">
              Your custom design brief is ready. Click below to open WhatsApp with your request details and reference link already filled in.
            </p>

            {/* Reference Image Attachment Notice & Accessible Links */}
            {hasUploadedRefs && (
              <div className="rounded-xl bg-[#262229] border border-[#B88C9A]/35 p-4 sm:p-5 mb-6 space-y-4">
                <div className="flex items-start gap-2.5 text-xs sm:text-sm text-[#F1EAE4]">
                  <CheckCircle2 className="w-4 h-4 text-[#B88C9A] shrink-0 mt-0.5" />
                  <div>
                    <p className="font-medium text-[#F1EAE4]">
                      Your reference image is ready. Please attach the image in WhatsApp before sending your request.
                    </p>
                    <p className="text-xs text-[#B8AFB5] mt-1">
                      WhatsApp click-to-chat links cannot attach local image files automatically, so we&apos;ve also included a direct viewable link inside your message so Nōwæh can open your reference immediately.
                    </p>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {referenceImages.map((img) => (
                    <div
                      key={img.localId}
                      className="rounded-lg bg-[#211F24] border border-[#F1EAE4]/10 p-3 flex items-center gap-3"
                    >
                      <img
                        src={img.previewUrl}
                        alt={img.fileName}
                        className="w-14 h-14 rounded-md object-contain bg-[#18161A] shrink-0"
                      />
                      <div className="min-w-0 flex-1 space-y-1.5">
                        <p className="text-xs text-[#F1EAE4] truncate">{img.fileName}</p>
                        <div className="flex flex-wrap items-center gap-2">
                          {img.remoteUrl && (
                            <>
                              <a
                                href={img.remoteUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-1 text-[11px] text-[#B88C9A] hover:text-[#F1EAE4]"
                              >
                                <ExternalLink className="w-3 h-3" />
                                <span>Open Link</span>
                              </a>
                              <button
                                type="button"
                                onClick={() => handleCopyLink(img.remoteUrl!)}
                                className="inline-flex items-center gap-1 text-[11px] text-[#D9C9B8] hover:text-[#F1EAE4] cursor-pointer"
                              >
                                <Copy className="w-3 h-3" />
                                <span>{copiedUrl === img.remoteUrl ? 'Copied' : 'Copy Link'}</span>
                              </button>
                            </>
                          )}
                          <a
                            href={img.previewUrl}
                            download={img.fileName}
                            className="inline-flex items-center gap-1 text-[11px] text-[#B8AFB5] hover:text-[#F1EAE4]"
                          >
                            <Download className="w-3 h-3" />
                            <span>Save</span>
                          </a>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Structured Order Summary */}
            <div className="rounded-xl bg-[#211F24] border border-[#F1EAE4]/10 p-5 space-y-2 text-xs sm:text-sm text-[#B8AFB5] mb-7">
              <p>
                <span className="text-[#D9C9B8]">Request Number:</span>{' '}
                <span className="font-mono-tabular text-[#F1EAE4]">{submittedOrder.requestNumber}</span>
              </p>
              <p>
                <span className="text-[#D9C9B8]">Design Type:</span> {submittedOrder.designType}
              </p>
              {submittedOrder.purpose && (
                <p>
                  <span className="text-[#D9C9B8]">Purpose:</span> {submittedOrder.purpose}
                </p>
              )}
              <p>
                <span className="text-[#D9C9B8]">Selected Package:</span> {submittedOrder.packageChoice}
              </p>
              {submittedOrder.deliveryDate && (
                <p>
                  <span className="text-[#D9C9B8]">Preferred Delivery:</span> {submittedOrder.deliveryDate}
                </p>
              )}
              {submittedOrder.colorPreferences && (
                <p>
                  <span className="text-[#D9C9B8]">Preferred Colors:</span> {submittedOrder.colorPreferences}
                </p>
              )}
              <p>
                <span className="text-[#D9C9B8]">Text to Include:</span> {submittedOrder.details}
              </p>
              {submittedOrder.referenceDescription && (
                <p>
                  <span className="text-[#D9C9B8]">Reference Description:</span>{' '}
                  {submittedOrder.referenceDescription}
                </p>
              )}
              {submittedOrder.assetFileName && (
                <p>
                  <span className="text-[#D9C9B8]">Customer Logo / Photo:</span>{' '}
                  {submittedOrder.assetFileName} (please attach in WhatsApp chat)
                </p>
              )}
              {submittedOrder.notes && (
                <p>
                  <span className="text-[#D9C9B8]">Additional Notes:</span> {submittedOrder.notes}
                </p>
              )}
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <MotionAnchor
                href={waUrl}
                target="_blank"
                rel="noopener noreferrer"
                variant="primary"
                size="lg"
                tiltOnHover
                className="flex-1"
              >
                <MessageCircle className="w-4 h-4" />
                <span>Send Request on WhatsApp</span>
              </MotionAnchor>

              <MotionButton
                variant="secondary"
                size="lg"
                onClick={() => setSubmittedOrder(null)}
              >
                Edit Request
              </MotionButton>
            </div>
          </motion.div>
        </div>
      </section>
    );
  }

  return (
    <section className="py-12 lg:py-16">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
          className="max-w-2xl mb-10"
        >
          <p className="text-xs uppercase tracking-[0.2em] text-[#B88C9A] mb-2">
            Custom Design Request
          </p>
          <h1 className="font-display text-4xl sm:text-5xl font-medium text-[#F1EAE4] leading-tight mb-3">
            Bring your idea. We create a design around it.
          </h1>
          <p className="text-sm sm:text-base text-[#B8AFB5]">
            Fill out your preferences below—we&apos;ll confirm everything with you on WhatsApp before starting.
          </p>
        </motion.div>

        <motion.form
          onSubmit={handleSubmit}
          noValidate
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.48, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
          className="rounded-2xl bg-[#302B32] border border-[#F1EAE4]/10 p-6 sm:p-9 space-y-6"
        >
          {/* Contact Information */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            <div>
              <label htmlFor="order-name" className="block text-xs uppercase tracking-[0.14em] text-[#D9C9B8] mb-2">
                Name *
              </label>
              <input
                id="order-name"
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Your full name"
                className={inputBase}
              />
              {errors.name && (
                <p className="mt-1.5 text-xs text-[#E5A3B3] flex items-center gap-1">
                  <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                  <span>{errors.name}</span>
                </p>
              )}
            </div>

            <div>
              <label htmlFor="order-whatsapp" className="block text-xs uppercase tracking-[0.14em] text-[#D9C9B8] mb-2">
                WhatsApp Number *
              </label>
              <input
                id="order-whatsapp"
                type="tel"
                value={whatsapp}
                onChange={(e) => setWhatsapp(e.target.value)}
                placeholder="+91 98765 43210"
                className={inputBase}
              />
              {errors.whatsapp && (
                <p className="mt-1.5 text-xs text-[#E5A3B3] flex items-center gap-1">
                  <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                  <span>{errors.whatsapp}</span>
                </p>
              )}
            </div>

            <div>
              <label htmlFor="order-email" className="block text-xs uppercase tracking-[0.14em] text-[#D9C9B8] mb-2">
                Email Address *
              </label>
              <input
                id="order-email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                className={inputBase}
              />
              {errors.email && (
                <p className="mt-1.5 text-xs text-[#E5A3B3] flex items-center gap-1">
                  <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                  <span>{errors.email}</span>
                </p>
              )}
            </div>
          </div>

          {/* Design Scope */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5 pt-2 border-t border-[#F1EAE4]/8">
            <div>
              <label htmlFor="order-type" className="block text-xs uppercase tracking-[0.14em] text-[#D9C9B8] mb-2">
                Design Type
              </label>
              <select
                id="order-type"
                value={designType}
                onChange={(e) => setDesignType(e.target.value)}
                className={inputBase}
              >
                {DESIGN_TYPE_OPTIONS.map((opt) => (
                  <option key={opt} value={opt} className="bg-[#211F24] text-[#F1EAE4]">
                    {opt}
                  </option>
                ))}
              </select>

              {designType === 'Other Custom Design' && (
                <input
                  type="text"
                  value={customDesignType}
                  onChange={(e) => setCustomDesignType(e.target.value)}
                  placeholder="Specify custom design or inspiration"
                  className={`${inputBase} mt-2.5`}
                />
              )}
            </div>

            <div>
              <label htmlFor="order-purpose" className="block text-xs uppercase tracking-[0.14em] text-[#D9C9B8] mb-2">
                Purpose of Design
              </label>
              <input
                id="order-purpose"
                type="text"
                value={purpose}
                onChange={(e) => setPurpose(e.target.value)}
                placeholder="e.g. Sister's wedding, store launch, school science exhibition"
                className={inputBase}
              />
            </div>
          </div>

          {/* Dates & Colors */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            <div>
              <label htmlFor="order-event-date" className="block text-xs uppercase tracking-[0.14em] text-[#D9C9B8] mb-2">
                Event or Project Date
              </label>
              <input
                id="order-event-date"
                type="date"
                value={eventDate}
                onChange={(e) => setEventDate(e.target.value)}
                className={inputBase}
              />
            </div>

            <div>
              <label htmlFor="order-delivery-date" className="block text-xs uppercase tracking-[0.14em] text-[#D9C9B8] mb-2">
                Preferred Delivery Date
              </label>
              <input
                id="order-delivery-date"
                type="date"
                value={deliveryDate}
                onChange={(e) => setDeliveryDate(e.target.value)}
                className={inputBase}
              />
            </div>

            <div>
              <label htmlFor="order-colors" className="block text-xs uppercase tracking-[0.14em] text-[#D9C9B8] mb-2">
                Color Preferences
              </label>
              <input
                id="order-colors"
                type="text"
                value={colorPreferences}
                onChange={(e) => setColorPreferences(e.target.value)}
                placeholder="e.g. Dusty rose, cream & charcoal"
                className={inputBase}
              />
            </div>
          </div>

          {/* Reference Image Upload & Camera Section */}
          <ReferenceUploadSection
            images={referenceImages}
            onChangeImages={setReferenceImages}
            description={referenceDescription}
            onChangeDescription={setReferenceDescription}
          />
          {errors.references && (
            <p className="text-xs text-[#E5A3B3] flex items-center gap-1.5">
              <Loader2 className="w-3.5 h-3.5 animate-spin shrink-0" />
              <span>{errors.references}</span>
            </p>
          )}

          {/* Text / Content & Customer Logo / Photo Upload */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-5 pt-4 border-t border-[#F1EAE4]/10">
            <div className="md:col-span-7">
              <label htmlFor="order-details" className="block text-xs uppercase tracking-[0.14em] text-[#D9C9B8] mb-2">
                Text or Details to Include *
              </label>
              <textarea
                id="order-details"
                rows={4}
                value={details}
                onChange={(e) => setDetails(e.target.value)}
                placeholder="Headlines, names, venue, pricing/copy, dimensions, or mood notes..."
                className={inputBase}
              />
              {errors.details && (
                <p className="mt-1.5 text-xs text-[#E5A3B3] flex items-center gap-1">
                  <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                  <span>{errors.details}</span>
                </p>
              )}
            </div>

            <div className="md:col-span-5 flex flex-col justify-between">
              <div>
                <span className="block text-xs uppercase tracking-[0.14em] text-[#D9C9B8] mb-2">
                  Your Logo or Photo to Include (Optional)
                </span>
                <label className="flex flex-col items-center justify-center rounded-xl border border-dashed border-[#F1EAE4]/20 hover:border-[#B88C9A]/60 bg-[#211F24]/70 p-4 text-center cursor-pointer transition-colors min-h-[108px]">
                  <Upload className="w-5 h-5 text-[#B88C9A] mb-1.5" />
                  <span className="text-xs text-[#F1EAE4]">
                    {uploadedFile ? uploadedFile.name : 'Attach your brand logo or personal photo'}
                  </span>
                  <span className="text-[11px] text-[#B8AFB5] mt-0.5">
                    PNG, JPG, SVG, or PDF
                  </span>
                  <input
                    type="file"
                    accept="image/*,.pdf"
                    onChange={handleFileChange}
                    className="sr-only"
                  />
                </label>

                {uploadedFile && (
                  <div className="mt-2 flex items-center justify-between gap-2 text-xs text-[#D9C9B8]">
                    <div className="flex items-center gap-2 min-w-0">
                      {uploadedFile.previewUrl && (
                        <img
                          src={uploadedFile.previewUrl}
                          alt="Uploaded preview"
                          className="w-8 h-8 rounded object-cover border border-[#F1EAE4]/15"
                        />
                      )}
                      <span className="truncate">{uploadedFile.name}</span>
                    </div>
                    <button
                      type="button"
                      onClick={() => setUploadedFile(null)}
                      className="text-[#B8AFB5] hover:text-[#F1EAE4] cursor-pointer"
                      aria-label="Remove uploaded file"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Package Selection */}
          <div className="pt-2 border-t border-[#F1EAE4]/8">
            <span className="block text-xs uppercase tracking-[0.14em] text-[#D9C9B8] mb-2.5">
              Package Selection
            </span>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              {(['Basic Design', 'Standard Design', 'Premium Design Package'] as const).map(
                (pkg) => {
                  const selected = packageChoice === pkg;
                  return (
                    <motion.button
                      key={pkg}
                      type="button"
                      whileTap={{ scale: 0.97 }}
                      onClick={() => setPackageChoice(pkg)}
                      className={`px-4 py-3 rounded-xl border text-left transition-colors cursor-pointer ${
                        selected
                          ? 'bg-[#211F24] border-[#B88C9A] text-[#F1EAE4]'
                          : 'bg-[#211F24]/50 border-[#F1EAE4]/10 text-[#B8AFB5] hover:border-[#F1EAE4]/25'
                      }`}
                    >
                      <p className="font-display text-lg font-medium text-[#F1EAE4]">{pkg}</p>
                      <p className="text-[11px] text-[#B88C9A] mt-0.5">
                        {selected ? 'Selected' : 'Select package'}
                      </p>
                    </motion.button>
                  );
                }
              )}
            </div>
          </div>

          {/* Additional Notes */}
          <div>
            <label htmlFor="order-notes" className="block text-xs uppercase tracking-[0.14em] text-[#D9C9B8] mb-2">
              Additional Notes
            </label>
            <textarea
              id="order-notes"
              rows={2}
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="Anything else you'd like us to keep in mind..."
              className={inputBase}
            />
          </div>

          {/* Submit Row */}
          <div className="pt-4 border-t border-[#F1EAE4]/10 flex flex-wrap items-center justify-between gap-4">
            <p className="text-xs text-[#B8AFB5]">
              Designs are crafted with AI-assisted tools and Canva, reviewed manually before delivery.
            </p>
            <MotionButton
              type="submit"
              variant="primary"
              size="lg"
              disabled={isUploadingReferences}
            >
              {isUploadingReferences ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  <span>Preparing Reference Link...</span>
                </>
              ) : (
                <span>Send Request on WhatsApp</span>
              )}
            </MotionButton>
          </div>
        </motion.form>
      </div>
    </section>
  );
};
