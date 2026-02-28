export function HowItWorks() {
  const steps = [
    {
      number: 1,
      title: 'Choose Your Enrichment',
      desc: "Pick from our range of vet-approved snuffle mats and puzzle toys based on your dog's needs and energy level.",
    },
    {
      number: 2,
      title: 'Hide the Treats',
      desc: 'Scatter kibble or treats throughout the mat or puzzle. Takes just 30 seconds to set up for hours of engagement.',
    },
    {
      number: 3,
      title: 'Watch Them Thrive',
      desc: 'Your pup uses their natural instincts to sniff, forage, and solve — emerging calmer, happier, and fulfilled.',
    },
  ];

  return (
    <section className="how-section">
      <div className="container">
        <div className="how-header">
          <div className="section-label">How It Works</div>
          <h2 className="section-title">Three Steps to a Happier Dog</h2>
          <p className="section-subtitle">
            It's easier than you think to give your dog the mental stimulation they crave.
          </p>
        </div>

        <div className="how-steps">
          {steps.map((step) => (
            <div className="how-step" key={step.number}>
              <div className="how-step-number">{step.number}</div>
              <h3 className="how-step-title">{step.title}</h3>
              <p className="how-step-desc">{step.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
