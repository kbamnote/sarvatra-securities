import HiringForm from './HiringForm';
import { company } from '../lib/content';

export default function HiringSection() {
  return (
    <section id="hiring" className="hiring-section" aria-labelledby="hiring-title">
      <div className="consultation hiring-layout">
        <div className="consultation-copy hiring-copy">
          <div className="section-label"><span /> CAREERS</div>
          <h2 id="hiring-title">Join our <br /><em>security team.</em></h2>
          <p>Interested in working with Sarvatra Security Services? Share your details and preferred job location to apply for available security roles.</p>
          <p className="hiring-locations">Job locations <strong>Nagpur / Pune</strong></p>
          <img className="hiring-photo" src="/assets/service-01.webp" alt="Illustrative Sarvatra security guard in sky-blue uniform" loading="lazy" width="1122" height="1402" />
        </div>
        <div className="form-panel">
          <h3>Job application</h3>
          <p>Complete the form and send your application to our team.</p>
          <HiringForm whatsapp={company.whatsapp} />
        </div>
      </div>
    </section>
  );
}
