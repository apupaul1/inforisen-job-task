import { Card } from "@heroui/react";

type Brand =
  | "visa"
  | "mastercard"
  | "amex"
  | "bkash"
  | "upay"
  | "nagad"
  | "rocket"
  | "verified"
  | "ok"
  | "dbbl"
  | "mygp"
  | "cellfin"
  | "mtb"
  | "city"
  | "omoney"
  | "mcash"
  | "unionpay"
  | "nexpay";

const verifiedMethods: Brand[] = [
  "visa",
  "mastercard",
  "amex",
  "bkash",
  "upay",
  "nagad",
  "rocket",
  "verified",
  "ok",
  "dbbl",
  "mygp",
  "cellfin",
  "mtb",
  "city",
  "omoney",
  "mcash",
];

const epsMethods: Brand[] = [
  "visa",
  "mastercard",
  "amex",
  "unionpay",
  "bkash",
  "rocket",
  "ok",
  "upay",
  "dbbl",
  "nexpay",
  "nagad",
  "mcash",
  "verified",
  "cellfin",
];

function BrandMark({ brand }: { brand: Brand }) {
  switch (brand) {
    case "visa":
      return (
        <span className="flex flex-col items-center leading-none">
          <span className="text-lg font-black tracking-tight text-sky-200 italic">
            VISA
          </span>
          <span className="mt-0.5 h-0.5 w-9 rounded-full bg-amber-400" />
        </span>
      );
    case "mastercard":
      return (
        <span className="flex items-center">
          <span className="size-6 rounded-full bg-red-500" />
          <span className="-ml-2.5 size-6 rounded-full bg-amber-400/90" />
        </span>
      );
    case "amex":
      return (
        <span className="rounded-sm px-1.5 py-1 text-center text-xs leading-tight font-black text-blue-500">
          AMERICAN
          <span className="block">EXPRESS</span>
        </span>
      );
    case "bkash":
      return (
        <span className="flex items-center gap-1">
          <span className="size-2 rotate-45 bg-pink-500" />
          <span className="text-sm leading-none font-bold text-pink-500 italic">
            bKash
          </span>
        </span>
      );
    case "upay":
      return (
        <span className="flex items-center gap-1">
          <span className="size-2 rotate-45 bg-fuchsia-500" />
          <span className="text-sm leading-none font-bold text-fuchsia-400 italic">
            upay
          </span>
        </span>
      );
    case "nagad":
      return (
        <span className="flex items-center gap-1">
          <span className="flex size-5 items-center justify-center rounded-full bg-orange-500 text-xs font-black text-white">
            N
          </span>
          <span className="text-xs font-bold text-orange-400">Nagad</span>
        </span>
      );
    case "rocket":
      return (
        <span className="flex items-center gap-1">
          <span className="size-2 rotate-45 rounded-sm bg-purple-500" />
          <span className="text-xs font-bold text-purple-400">Rocket</span>
        </span>
      );
    case "verified":
      return (
        <span className="flex size-7 items-center justify-center rounded-md bg-linear-to-br from-white to-slate-200 text-sm font-black text-violet-600">
          P
        </span>
      );
    case "ok":
      return (
        <span className="flex items-center gap-1">
          <span className="flex size-5 items-center justify-center rounded-full border-2 border-yellow-400 text-xs text-yellow-400">
            •
          </span>
          <span className="text-sm font-black text-yellow-300">ok</span>
        </span>
      );
    case "dbbl":
      return (
        <span className="flex items-center gap-1">
          <span className="flex size-6 items-center justify-center rounded-full bg-green-600">
            <span className="flex size-3.5 items-center justify-center rounded-full bg-red-500">
              <span className="size-1.5 rounded-full bg-white" />
            </span>
          </span>
          <span className="text-xs font-bold text-green-400">DBBL</span>
        </span>
      );
    case "mygp":
      return (
        <span className="rounded bg-white px-1.5 py-0.5 text-xs leading-tight font-bold text-slate-800">
          MyGP
        </span>
      );
    case "cellfin":
      return (
        <span className="rounded bg-white px-1.5 py-0.5 text-xs leading-tight font-bold">
          <span className="text-red-500">Cell</span>
          <span className="text-emerald-600">Fin</span>
        </span>
      );
    case "mtb":
      return (
        <span className="flex items-center gap-1">
          <span className="text-xs font-black text-red-500">»</span>
          <span className="text-sm font-black text-red-500">MTB</span>
        </span>
      );
    case "city":
      return (
        <span className="flex size-7 items-center justify-center rounded bg-red-600 text-sm font-black text-white">
          ≈
        </span>
      );
    case "omoney":
      return (
        <span className="flex items-center gap-1">
          <span className="flex size-5 items-center justify-center rounded-full bg-yellow-400 text-xs font-black text-stone-900">
            @
          </span>
          <span className="hidden text-xs font-bold text-yellow-300 md:inline">
            Omoney
          </span>
        </span>
      );
    case "mcash":
      return (
        <span className="flex items-center gap-1">
          <span className="flex size-5 items-center justify-center rounded-full border-2 border-green-400 text-xs font-black text-green-400">
            M
          </span>
          <span className="text-xs font-black text-green-400">Cash</span>
        </span>
      );
    case "unionpay":
      return (
        <span className="flex items-center">
          <span className="h-5 w-4 -skew-x-12 rounded-full bg-red-500" />
          <span className="-ml-2 h-5 w-4 -skew-x-12 rounded-full bg-blue-500" />
          <span className="-ml-2 h-5 w-4 -skew-x-12 rounded-full bg-emerald-500" />
        </span>
      );
    case "nexpay":
      return (
        <span className="flex items-baseline leading-none">
          <span className="text-xs font-bold text-sky-300 italic">nex</span>
          <span className="text-sm font-black text-sky-400 italic">pay</span>
        </span>
      );
  }
}

const brandNames: Record<Brand, string> = {
  visa: "Visa",
  mastercard: "Mastercard",
  amex: "American Express",
  bkash: "bKash",
  upay: "Upay",
  nagad: "Nagad",
  rocket: "Rocket",
  verified: "Verified Pay",
  ok: "OK Wallet",
  dbbl: "DBBL",
  mygp: "MyGP",
  cellfin: "CellFin",
  mtb: "MTB",
  city: "City Bank",
  omoney: "Omoney",
  mcash: "MCash",
  unionpay: "UnionPay",
  nexpay: "Nexpay",
};

function MethodTile({ brand }: { brand: Brand }) {
  return (
    <div className="relative flex h-13 items-center justify-center overflow-hidden rounded-lg border border-orange-500/25 bg-stone-950 px-2 shadow-inner shadow-orange-950/30">
      <span
        aria-hidden="true"
        className="absolute inset-0 bg-linear-to-tr from-orange-500/20 via-orange-500/5 to-white/10"
      />
      <span
        aria-hidden="true"
        className="absolute inset-y-0 -left-8 w-10 rotate-12 bg-white/15 blur-md"
      />
      <span
        aria-hidden="true"
        className="absolute inset-y-0 -right-8 w-10 -rotate-12 bg-white/5 blur-md"
      />
      <span
        aria-label={brandNames[brand]}
        className="relative flex items-center justify-center"
        role="img"
      >
        <BrandMark brand={brand} />
      </span>
    </div>
  );
}

function MethodGrid({
  methods,
  columns,
}: {
  methods: Brand[];
  columns: "seven" | "eight";
}) {
  const grid =
    columns === "seven"
      ? "grid-cols-4 md:grid-cols-7"
      : "grid-cols-4 md:grid-cols-8";

  return (
    <div className={`grid gap-x-2.5 gap-y-5 ${grid}`}>
      {methods.map((brand, index) => (
        <MethodTile brand={brand} key={`${brand}-${index}`} />
      ))}
    </div>
  );
}

export default function PaymentGateways() {
  return (
    <section
      aria-labelledby="gateways-heading"
      className="relative isolate overflow-hidden bg-ink font-display text-white"
    >
      <h2 className="sr-only" id="gateways-heading">
        Accepted payment gateways
      </h2>

      <div className="relative z-10 mx-auto w-full max-w-5xl px-6 pt-10 pb-20">
        <Card className="relative rounded-xl border border-accent/60 bg-transparent px-5 py-12 shadow-none md:px-6">
          <div className="absolute -top-7 left-16 flex items-center gap-1.5 bg-ink px-2 md:left-20">
            <span className="flex flex-col leading-none">
              <span className="text-xs font-semibold tracking-wide text-white">
                Verified by
              </span>
              <span className="mt-1 flex items-end gap-1.5">
                <span className="flex size-7 items-center justify-center rounded-md border border-violet-300/50 bg-violet-500/20 text-sm font-black text-violet-200 italic">
                  P
                </span>
                <span className="text-3xl leading-none font-black text-violet-400 italic">
                  Pay
                </span>
                <span className="mb-0.5 text-xs text-violet-300 italic">
                  click
                </span>
              </span>
            </span>
          </div>

          <MethodGrid columns="eight" methods={verifiedMethods} />
        </Card>

        <Card className="relative mt-32 rounded-xl border border-accent/60 bg-transparent px-5 py-12 shadow-none md:px-6">
          <h3 className="absolute -top-5 left-6 flex items-center gap-2 bg-ink px-4 text-2xl font-bold whitespace-nowrap md:left-20 md:text-3xl">
            <span className="text-emerald-400">Pay With</span>
            <span className="flex items-center gap-1">
              <span aria-hidden="true" className="flex flex-col gap-0.5">
                <span className="h-1 w-2 -skew-x-12 rounded-sm bg-emerald-400" />
                <span className="h-1 w-2 -skew-x-12 rounded-sm bg-emerald-400" />
              </span>
              <span className="text-red-500 italic">EPS</span>
            </span>
          </h3>

          <MethodGrid columns="seven" methods={epsMethods} />
        </Card>
      </div>
    </section>
  );
}
