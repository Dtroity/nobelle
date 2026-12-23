import React, { useMemo, useRef, useState } from 'react';
import {
  Apple,
  CheckCircle2,
  CreditCard,
  FileImage,
  Lock,
  Mail,
  ShieldCheck,
  Smartphone,
  Sparkles,
  Trash2,
  UploadCloud,
  Wallet,
} from 'lucide-react';
import { ADDONS, PACKAGES, STYLES, formatPrice } from '../data/catalog';

interface OrderFormProps {
  selectedPackageId: string;
  onSelectPackage: (id: string) => void;
}

interface UploadedFileItem {
  id: string;
  file: File;
  previewUrl?: string;
}

type PaymentMethod = 'card' | 'apple' | 'google' | 'paypal';

const PAYMENT_METHODS = [
  { id: 'card', label: 'Card', icon: CreditCard },
  { id: 'apple', label: 'Apple Pay', icon: Apple },
  { id: 'google', label: 'Google Pay', icon: Smartphone },
  { id: 'paypal', label: 'PayPal', icon: Wallet },
] as const;

const inputClass =
  'w-full rounded-xl border border-[#1E1B4B]/15 bg-[#FFFBF5] px-4 py-2.5 text-sm text-[#1E1B4B] outline-none focus:border-[#FF6B4A] focus:ring-2 focus:ring-[#FF6B4A]/20';

export const OrderForm: React.FC<OrderFormProps> = ({ selectedPackageId, onSelectPackage }) => {
  const [selectedStyleId, setSelectedStyleId] = useState<string>(STYLES[0].id);
  const [selectedAddonIds, setSelectedAddonIds] = useState<string[]>([]);
  const [childName, setChildName] = useState('');
  const [childAge, setChildAge] = useState('');
  const [story, setStory] = useState('');
  const [parentName, setParentName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [files, setFiles] = useState<UploadedFileItem[]>([]);
  const [isDragging, setIsDragging] = useState(false);
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>('card');
  const [agreed, setAgreed] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const [isProcessing, setIsProcessing] = useState(false);
  const [completedOrder, setCompletedOrder] = useState<{
    orderNumber: string;
    total: number;
    email: string;
    packageName: string;
  } | null>(null);

  const fileInputRef = useRef<HTMLInputElement>(null);

  const selectedPackage = useMemo(
    () => PACKAGES.find((p) => p.id === selectedPackageId) ?? PACKAGES[1],
    [selectedPackageId]
  );

  const totalPrice = useMemo(() => {
    const addonsSum = selectedAddonIds.reduce((sum, id) => {
      const addon = ADDONS.find((a) => a.id === id);
      return sum + (addon ? addon.price : 0);
    }, 0);
    return selectedPackage.price + addonsSum;
  }, [selectedPackage, selectedAddonIds]);

  const toggleAddon = (id: string) => {
    setSelectedAddonIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const addFiles = (incoming: FileList | null) => {
    if (!incoming) return;
    const next: UploadedFileItem[] = [];
    Array.from(incoming).forEach((file) => {
      if (file.size > 25 * 1024 * 1024) return;
      const isImage = file.type.startsWith('image/');
      next.push({
        id: `${file.name}-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
        file,
        previewUrl: isImage ? URL.createObjectURL(file) : undefined,
      });
    });
    setFiles((prev) => [...prev, ...next].slice(0, 10));
  };

  const removeFile = (id: string) => {
    setFiles((prev) => {
      const target = prev.find((f) => f.id === id);
      if (target?.previewUrl) URL.revokeObjectURL(target.previewUrl);
      return prev.filter((f) => f.id !== id);
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);

    if (!parentName.trim() || !email.trim()) {
      setErrorMsg('Please enter your name and the email where we should send your cartoon.');
      return;
    }
    if (!story.trim() && files.length === 0) {
      setErrorMsg('Please describe your story idea or upload at least one drawing or photo.');
      return;
    }
    if (!agreed) {
      setErrorMsg('Please confirm that you agree to the Terms of Service and Privacy Policy.');
      return;
    }

    setIsProcessing(true);

    setTimeout(() => {
      const randomNum = Math.floor(100000 + Math.random() * 900000);
      setCompletedOrder({
        orderNumber: `NB-${randomNum}`,
        total: totalPrice,
        email: email.trim(),
        packageName: selectedPackage.name,
      });
      setIsProcessing(false);
    }, 1100);
  };

  const resetOrder = () => {
    setCompletedOrder(null);
    setStory('');
    setFiles([]);
    setSelectedAddonIds([]);
  };

  if (completedOrder) {
    return (
      <section id="order" className="py-16 sm:py-24">
        <div className="mx-auto max-w-2xl px-4 sm:px-6">
          <div className="rounded-[2rem] border-2 border-[#2EC4B6]/40 bg-white p-8 text-center shadow-xl sm:p-12">
            <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-full bg-[#2EC4B6]/15 text-[#0F766E]">
              <CheckCircle2 className="h-9 w-9" />
            </div>
            <span className="inline-block rounded-full bg-[#2EC4B6]/15 px-4 py-1 text-xs font-bold text-[#0F766E]">
              Payment confirmed • Order {completedOrder.orderNumber}
            </span>
            <h2 className="font-display mt-4 text-3xl font-black text-[#1E1B4B]">
              Thank you! Your order is in the studio
            </h2>
            <p className="mt-3 text-base leading-relaxed text-[#1E1B4B]/75">
              We've received your files and your payment of{' '}
              <strong className="text-[#1E1B4B]">{formatPrice(completedOrder.total)}</strong> for
              the {completedOrder.packageName} package. Your receipt and confirmation have been sent
              to <strong className="text-[#1E1B4B]">{completedOrder.email}</strong>.
            </p>
            <div className="mt-6 rounded-2xl bg-[#FFFBF5] p-4 text-left text-sm text-[#1E1B4B]/80">
              <p className="font-semibold text-[#1E1B4B]">What happens next:</p>
              <ul className="mt-2 list-disc space-y-1 pl-5">
                <li>A producer reviews your files and story within 2 business hours.</li>
                <li>Our animators create your cartoon in the style you picked.</li>
                <li>The finished video arrives in your inbox as a private download link.</li>
              </ul>
            </div>
            <button
              type="button"
              onClick={resetOrder}
              className="mt-7 inline-flex cursor-pointer items-center justify-center rounded-full bg-[#1E1B4B] px-7 py-3.5 text-sm font-bold text-white transition-colors hover:bg-[#312E81]"
            >
              Order another cartoon
            </button>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section id="order" className="py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="mx-auto max-w-2xl text-center">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-[#FF6B4A]/15 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-[#D94726]">
            <Sparkles className="h-3.5 w-3.5" />
            Order & secure checkout
          </span>
          <h2 className="font-display mt-3 text-3xl font-black text-[#1E1B4B] sm:text-4xl">
            Upload your ideas and order your cartoon
          </h2>
          <p className="mt-3 text-base text-[#1E1B4B]/70">
            Fill out the form, attach drawings or photos and complete payment. We'll start right
            away and email you the finished cartoon.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="mt-10 grid gap-8 lg:grid-cols-12">
          <div className="space-y-6 lg:col-span-7">
            <div className="rounded-3xl border border-[#1E1B4B]/10 bg-white p-6 shadow-sm sm:p-7">
              <h3 className="font-display text-lg font-extrabold text-[#1E1B4B]">
                1. Package & animation style
              </h3>

              <div className="mt-4 grid gap-3 sm:grid-cols-2">
                {PACKAGES.map((pkg) => {
                  const active = pkg.id === selectedPackage.id;
                  return (
                    <button
                      key={pkg.id}
                      type="button"
                      onClick={() => onSelectPackage(pkg.id)}
                      className={`cursor-pointer rounded-2xl border-2 p-3.5 text-left transition-all ${
                        active
                          ? 'border-[#FF6B4A] bg-[#FF6B4A]/5'
                          : 'border-[#1E1B4B]/10 bg-[#FFFBF5] hover:border-[#1E1B4B]/25'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-display text-sm font-extrabold text-[#1E1B4B]">
                          {pkg.name}
                        </span>
                        <span className="text-sm font-bold text-[#FF6B4A]">
                          {formatPrice(pkg.price)}
                        </span>
                      </div>
                      <p className="mt-1 text-xs text-[#1E1B4B]/65">
                        {pkg.duration} • {pkg.turnaround}
                      </p>
                    </button>
                  );
                })}
              </div>

              <div className="mt-5">
                <label className="mb-2 block text-sm font-semibold text-[#1E1B4B]">
                  Choose an animation style
                </label>
                <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-4">
                  {STYLES.map((style) => {
                    const active = style.id === selectedStyleId;
                    return (
                      <button
                        key={style.id}
                        type="button"
                        onClick={() => setSelectedStyleId(style.id)}
                        className={`cursor-pointer rounded-2xl border-2 px-3 py-2.5 text-center transition-all ${
                          active
                            ? 'border-[#7C5CFF] bg-[#7C5CFF]/10'
                            : 'border-[#1E1B4B]/10 bg-[#FFFBF5] hover:border-[#1E1B4B]/25'
                        }`}
                      >
                        <div className="text-xl">{style.emoji}</div>
                        <div className="mt-1 text-xs font-bold text-[#1E1B4B]">{style.name}</div>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            <div className="rounded-3xl border border-[#1E1B4B]/10 bg-white p-6 shadow-sm sm:p-7">
              <h3 className="font-display text-lg font-extrabold text-[#1E1B4B]">
                2. Tell us the story and upload your files
              </h3>

              <div className="mt-4 grid gap-4 sm:grid-cols-2">
                <div>
                  <label htmlFor="childName" className="mb-1.5 block text-sm font-semibold text-[#1E1B4B]">
                    Child's name / hero's name
                  </label>
                  <input
                    id="childName"
                    type="text"
                    value={childName}
                    onChange={(e) => setChildName(e.target.value)}
                    placeholder="e.g. Emma or Liam"
                    className={inputClass}
                  />
                </div>
                <div>
                  <label htmlFor="childAge" className="mb-1.5 block text-sm font-semibold text-[#1E1B4B]">
                    Child's age
                  </label>
                  <input
                    id="childAge"
                    type="text"
                    value={childAge}
                    onChange={(e) => setChildAge(e.target.value)}
                    placeholder="e.g. 7"
                    className={inputClass}
                  />
                </div>
              </div>

              <div className="mt-4">
                <label htmlFor="story" className="mb-1.5 block text-sm font-semibold text-[#1E1B4B]">
                  Story, wishes and lines for the voice-over
                </label>
                <textarea
                  id="story"
                  rows={4}
                  value={story}
                  onChange={(e) => setStory(e.target.value)}
                  placeholder="What happens in the cartoon? Where does the hero go, who do they meet, what music or birthday message should we include?"
                  className={inputClass.replace('py-2.5', 'py-3')}
                />
              </div>

              <div className="mt-4">
                <label className="mb-1.5 block text-sm font-semibold text-[#1E1B4B]">
                  Drawings, sketches or photos (up to 10 files)
                </label>
                <div
                  onDragOver={(e) => {
                    e.preventDefault();
                    setIsDragging(true);
                  }}
                  onDragLeave={() => setIsDragging(false)}
                  onDrop={(e) => {
                    e.preventDefault();
                    setIsDragging(false);
                    addFiles(e.dataTransfer.files);
                  }}
                  onClick={() => fileInputRef.current?.click()}
                  className={`flex cursor-pointer flex-col items-center justify-center rounded-2xl border-2 border-dashed px-4 py-7 text-center transition-colors ${
                    isDragging
                      ? 'border-[#FF6B4A] bg-[#FF6B4A]/10'
                      : 'border-[#1E1B4B]/20 bg-[#FFFBF5] hover:border-[#FF6B4A]/60'
                  }`}
                >
                  <UploadCloud className="h-9 w-9 text-[#FF6B4A]" />
                  <p className="mt-2 text-sm font-semibold text-[#1E1B4B]">
                    Click or drag files here
                  </p>
                  <p className="mt-1 text-xs text-[#1E1B4B]/60">
                    JPG, PNG, HEIC, WEBP, PDF • up to 25 MB each
                  </p>
                  <input
                    ref={fileInputRef}
                    type="file"
                    multiple
                    accept="image/*,.pdf,.heic"
                    className="hidden"
                    onChange={(e) => addFiles(e.target.files)}
                  />
                </div>

                {files.length > 0 && (
                  <ul className="mt-3 grid gap-2 sm:grid-cols-2">
                    {files.map((item) => (
                      <li
                        key={item.id}
                        className="flex items-center justify-between gap-2 rounded-xl border border-[#1E1B4B]/10 bg-[#FFFBF5] p-2.5"
                      >
                        <div className="flex min-w-0 items-center gap-2.5">
                          {item.previewUrl ? (
                            <img
                              src={item.previewUrl}
                              alt={item.file.name}
                              className="h-10 w-10 shrink-0 rounded-lg object-cover"
                            />
                          ) : (
                            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#7C5CFF]/15 text-[#7C5CFF]">
                              <FileImage className="h-5 w-5" />
                            </div>
                          )}
                          <div className="min-w-0">
                            <p className="truncate text-xs font-semibold text-[#1E1B4B]">
                              {item.file.name}
                            </p>
                            <p className="text-[11px] text-[#1E1B4B]/55">
                              {(item.file.size / 1024 / 1024).toFixed(2)} MB
                            </p>
                          </div>
                        </div>
                        <button
                          type="button"
                          onClick={() => removeFile(item.id)}
                          className="cursor-pointer rounded-lg p-1.5 text-[#1E1B4B]/50 hover:bg-red-50 hover:text-red-500"
                          aria-label="Remove file"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            </div>

            <div className="rounded-3xl border border-[#1E1B4B]/10 bg-white p-6 shadow-sm sm:p-7">
              <h3 className="font-display text-lg font-extrabold text-[#1E1B4B]">
                3. Extras and delivery details
              </h3>

              <div className="mt-4 space-y-2.5">
                {ADDONS.map((addon) => {
                  const checked = selectedAddonIds.includes(addon.id);
                  return (
                    <label
                      key={addon.id}
                      className={`flex cursor-pointer items-start justify-between gap-3 rounded-2xl border p-3.5 transition-colors ${
                        checked
                          ? 'border-[#2EC4B6] bg-[#2EC4B6]/10'
                          : 'border-[#1E1B4B]/10 bg-[#FFFBF5] hover:border-[#1E1B4B]/25'
                      }`}
                    >
                      <div className="flex items-start gap-3">
                        <input
                          type="checkbox"
                          checked={checked}
                          onChange={() => toggleAddon(addon.id)}
                          className="mt-1 h-4 w-4 accent-[#2EC4B6]"
                        />
                        <div>
                          <div className="text-sm font-bold text-[#1E1B4B]">{addon.name}</div>
                          <div className="text-xs text-[#1E1B4B]/65">{addon.description}</div>
                        </div>
                      </div>
                      <span className="shrink-0 text-sm font-bold text-[#1E1B4B]">
                        +{formatPrice(addon.price)}
                      </span>
                    </label>
                  );
                })}
              </div>

              <div className="mt-6 grid gap-4 sm:grid-cols-2">
                <div>
                  <label htmlFor="parentName" className="mb-1.5 block text-sm font-semibold text-[#1E1B4B]">
                    Your name *
                  </label>
                  <input
                    id="parentName"
                    type="text"
                    required
                    autoComplete="name"
                    value={parentName}
                    onChange={(e) => setParentName(e.target.value)}
                    placeholder="Jane Smith"
                    className={inputClass}
                  />
                </div>
                <div>
                  <label htmlFor="email" className="mb-1.5 block text-sm font-semibold text-[#1E1B4B]">
                    Email for delivery *
                  </label>
                  <input
                    id="email"
                    type="email"
                    required
                    autoComplete="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@example.com"
                    className={inputClass}
                  />
                </div>
              </div>

              <div className="mt-4">
                <label htmlFor="phone" className="mb-1.5 block text-sm font-semibold text-[#1E1B4B]">
                  Phone (optional, in case we have a question)
                </label>
                <input
                  id="phone"
                  type="tel"
                  autoComplete="tel"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="(555) 123-4567"
                  className={inputClass}
                />
              </div>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="sticky top-24 rounded-3xl border-2 border-[#1E1B4B]/15 bg-white p-6 shadow-xl shadow-[#1E1B4B]/5 sm:p-7">
              <div className="flex items-center justify-between">
                <h3 className="font-display text-xl font-black text-[#1E1B4B]">Order summary</h3>
                <span className="inline-flex items-center gap-1 rounded-full bg-[#2EC4B6]/15 px-3 py-1 text-xs font-bold text-[#0F766E]">
                  <Mail className="h-3.5 w-3.5" />
                  Email delivery
                </span>
              </div>

              <div className="mt-5 space-y-3 border-b border-[#1E1B4B]/10 pb-5 text-sm">
                <div className="flex items-center justify-between">
                  <span className="font-semibold text-[#1E1B4B]">{selectedPackage.name}</span>
                  <span className="font-bold text-[#1E1B4B]">
                    {formatPrice(selectedPackage.price)}
                  </span>
                </div>
                <div className="flex items-center justify-between text-xs text-[#1E1B4B]/65">
                  <span>Turnaround</span>
                  <span>{selectedPackage.turnaround}</span>
                </div>
                {selectedAddonIds.map((id) => {
                  const addon = ADDONS.find((a) => a.id === id);
                  if (!addon) return null;
                  return (
                    <div key={id} className="flex items-center justify-between text-[#1E1B4B]/80">
                      <span>{addon.name}</span>
                      <span className="font-semibold">+{formatPrice(addon.price)}</span>
                    </div>
                  );
                })}
              </div>

              <div className="mt-4 flex items-baseline justify-between">
                <span className="text-base font-bold text-[#1E1B4B]">Total due today</span>
                <span className="font-display text-3xl font-black text-[#FF6B4A]">
                  {formatPrice(totalPrice)}
                </span>
              </div>

              <div className="mt-6">
                <p className="mb-2.5 text-sm font-semibold text-[#1E1B4B]">Payment method</p>
                <div className="grid grid-cols-2 gap-2 sm:grid-cols-4 lg:grid-cols-2 xl:grid-cols-4">
                  {PAYMENT_METHODS.map(({ id, label, icon: Icon }) => (
                    <button
                      key={id}
                      type="button"
                      onClick={() => setPaymentMethod(id)}
                      className={`flex cursor-pointer flex-col items-center justify-center gap-1.5 rounded-2xl border-2 px-2 py-3 text-center text-xs font-bold transition-all ${
                        paymentMethod === id
                          ? 'border-[#1E1B4B] bg-[#1E1B4B] text-white'
                          : 'border-[#1E1B4B]/10 bg-[#FFFBF5] text-[#1E1B4B] hover:border-[#1E1B4B]/30'
                      }`}
                    >
                      <Icon className="h-4 w-4" />
                      <span>{label}</span>
                    </button>
                  ))}
                </div>
              </div>

              <label className="mt-5 flex cursor-pointer items-start gap-2.5 text-xs text-[#1E1B4B]/70">
                <input
                  type="checkbox"
                  checked={agreed}
                  onChange={(e) => setAgreed(e.target.checked)}
                  className="mt-0.5 h-4 w-4 accent-[#FF6B4A]"
                />
                <span>
                  I agree to the Terms of Service and Privacy Policy, and I'm the parent or legal
                  guardian of the child whose photos and drawings I'm submitting.
                </span>
              </label>

              {errorMsg && (
                <div className="mt-4 rounded-xl border border-red-200 bg-red-50 px-3.5 py-2.5 text-xs font-medium text-red-700">
                  {errorMsg}
                </div>
              )}

              <button
                type="submit"
                disabled={isProcessing}
                className="mt-5 flex w-full cursor-pointer items-center justify-center gap-2 rounded-2xl bg-[#FF6B4A] px-6 py-4 text-base font-bold text-white shadow-lg shadow-[#FF6B4A]/30 transition-all hover:bg-[#F25533] disabled:cursor-not-allowed disabled:opacity-70"
              >
                <Lock className="h-4 w-4" />
                {isProcessing ? 'Processing payment...' : `Pay ${formatPrice(totalPrice)} & place order`}
              </button>

              <p className="mt-3.5 flex items-center justify-center gap-1.5 text-center text-xs text-[#1E1B4B]/60">
                <ShieldCheck className="h-4 w-4 text-[#2EC4B6]" />
                256-bit SSL encryption • Receipt emailed instantly
              </p>
            </div>
          </div>
        </form>
      </div>
    </section>
  );
};
