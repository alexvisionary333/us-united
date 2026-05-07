import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Style Guide",
  robots: { index: false, follow: false },
};

export default function StyleGuidePage() {
  return (
    <div>
      <div className="container w-container">
        <div className="text-block small">H1</div>
        <h1>7 Years.</h1>
        <div className="text-block small">H2</div>
        <h2>The work is <em>still not done.</em></h2>
        <div className="text-block small">H3</div>
        <h3>We are disrupting discord with:</h3>
        <div className="text-block small">H4</div>
        <h4>Unity  Everywhere</h4>
        <div className="text-block small">H5</div>
        <h5>before, during and after moments of crisis.</h5>
        <div className="text-block small">H6</div>
        <h6 className="heading h6">The work is still not done.</h6>
        <div className="text-block small">PARAGRAPH</div>
        <p>Lorem ipsum dolor sit amet, <strong>consectetur adipiscing elit.</strong> Suspendisse varius enim in eros elementum tristique. <em>Duis cursus, mi quis viverra ornare,</em> eros dolor interdum nulla, ut commodo diam libero vitae erat. Aenean faucibus nibh et justo cursus id rutrum lorem imperdiet. Nunc ut sem vitae risus tristique posuere.</p>
        <p className="p-large">Lorem ipsum dolor sit amet, <strong>consectetur adipiscing elit.</strong> Suspendisse varius enim in eros elementum tristique. <em>Duis cursus, mi quis viverra ornare,</em> eros dolor interdum nulla, ut commodo diam libero vitae erat. Aenean faucibus nibh et justo cursus id rutrum lorem imperdiet. Nunc ut sem vitae risus tristique posuere.</p>
        <div className="text-block small">BLOCK QUOTE</div>
        <blockquote className="block-quote">“If we don’t know how to talk to each other, it will always be  us vs. them.”</blockquote>
        <div className="text-block small">BUTTON</div>
        <a href="#footer" className="btn_fixed w-button">Join the Movement</a>
      </div>
    </div>
  );
}
