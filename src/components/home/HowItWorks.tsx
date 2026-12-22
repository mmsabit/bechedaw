const steps = [
  { number: "01", title: "Create an Account", description: "Join Bechedaw as a buyer or seller." },
  { number: "02", title: "Explore or List Products", description: "Browse products or create your own listing." },
  { number: "03", title: "Complete Your Purchase", description: "Enjoy a secure and convenient payment experience." },
  { number: "04", title: "Receive & Review", description: "Receive your product and share your experience." },
];

export default function HowItWorks() {
  return (
    <section className="bg-light-surface py-14 lg:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto mb-12 max-w-2xl text-center">
          <h2 className="text-balance font-headline text-headline-lg-mobile text-light-on-surface lg:text-headline-lg">Start Buying and Selling in Four Easy Steps</h2>
        </div>
        <div className="relative grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
          <div className="absolute left-[12%] right-[12%] top-7 hidden h-px bg-light-outline-variant lg:block" aria-hidden="true" />
          {steps.map((step, index) => (
            <div key={step.number} className="relative flex flex-col items-start gap-3 lg:items-center lg:text-center">
              <div className={`relative z-10 flex h-14 w-14 items-center justify-center rounded-full ring-4 ring-light-surface tabular-nums font-headline text-title-lg ${index === 0 ? "bg-light-primary text-light-on-primary" : "border border-light-primary bg-light-primary-container text-light-on-primary-container"}`}>
                {step.number}
              </div>
              <h3 className="mt-1 font-title text-title-lg text-light-on-surface">{step.title}</h3>
              <p className="font-body text-body-md text-light-on-surface-variant">{step.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
