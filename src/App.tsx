import React from 'react';
import ProjectScopeExplorer from './components/ProjectScopeExplorer';

const App: React.FC = () => {
  return (
    <div>
      <main>
        <ProjectScopeExplorer />
        <div>
          <p className="text-[13px] text-text/60 mt-12 px-4 text-center max-w-3xl mx-auto">
            Disclaimer: The estimate provided by the Southleft Project Scope Explorer is for informational purposes only and is not a final quote. Actual project costs may vary based on additional details, scope changes, and specific requirements discussed during the formal proposal process.
          </p>
        </div>
      </main>
      <footer className="c-footer l-wrap has-fade-up" role="contentinfo" style={{ translate: 'none', rotate: 'none', scale: 'none', transform: 'translate(0px, 0px)', opacity: 1, visibility: 'inherit' }}>
  <div className="c-footer__container l-container u-spacing--lg">
    <div className="c-footer__columns" data-bp="grid 6@lg">
      <div className="c-inquiry">
        <div className="c-inquiry u-spacing--lg" id="form-inquiry-content">
          <h2 className="o-heading o-heading--m c-inquiry__heading">
            Why work with us?
          </h2>
          <form id="form-inquiry" className="c-inquiry-form u-spacing--lg" action="https://formspree.io/f/xknlojgl" method="POST" data-bp="6--max">
            <p className="o-dek">
              We are ready to partner with you to achieve your organization's goals. Please fill out the project inquiry form below or email
              <a href="mailto:inquiries@southleft.com?subject=Southleft: Why work with us?"> inquiries@southleft.com</a>.
              Our team is excited to discuss your company strategy and project goals. To see if we're a good fit, please share:
            </p>

            <div className="o-field">
              <input id="name" name="name" type="text" placeholder="Name" required />
              <label htmlFor="name">Name<span>*</span></label>
            </div>

            <div className="o-field">
              <input id="email" name="email" type="email" placeholder="Email" required />
              <label htmlFor="email">Email<span>*</span></label>
            </div>

            <div className="o-field">
              <input id="organization" name="organization" type="text" placeholder="Organization" />
              <label htmlFor="organization">Organization</label>
            </div>

            <div className="o-field">
              <textarea rows="4" id="message" name="message" placeholder=" " required spellCheck="true"></textarea>
              <label htmlFor="message">Project goals<span>*</span></label>
            </div>

            <div className="o-field">
              <input id="budget" name="budget" type="text" placeholder="Budget range" />
              <label htmlFor="budget">Budget range</label>
            </div>

            <div className="o-field">
              <input id="timeline" name="timeline" type="text" placeholder="Timeline" />
              <label htmlFor="timeline">Timeline</label>
            </div>

            <button className="o-button" id="form-inquiry-button">
              <span data-text="Submit">Submit</span>
            </button>
          </form>
        </div>
        <div id="form-inquiry-status" className="o-rich-text">
          <h3>SUCCESS! Thank you for getting in touch!</h3>
          <p>We’ve received your inquiry and are excited to learn more about you and your project goals.</p>
          <p>We’ll reach out within 1-2 business days to schedule a video call to delve into your project’s requirements, timeline, and budget to ensure we’re the right team to provide you with the most effective solution.</p>
        </div>
      </div>

      <div className="c-footer__meta u-spacing--lg">
        <h2 className="o-heading o-heading--m c-inquiry__heading">Contact Us</h2>
        <div className="u-spacing">
          <p><strong>Location:</strong> All over the U.S.</p>
          <p><strong>Email:</strong> <a href="mailto:info@southleft.com">info@southleft.com</a></p>
          <p><strong>Phone:</strong> <a href="tel:8774224240">(877) 422-4240</a></p>
          <p>Ready to work with us? <a href="/contact">Start here</a>.</p>
        </div>
        <hr />
        <div data-bp="grid 6">
          <div className="c-footer__social">
            <div className="c-social-links">
              <a href="https://www.linkedin.com/company/southleft-llc/" className="c-social-links__item" target="_blank" aria-label="LinkedIn">
                <svg viewBox="0 0 376 376">
                  <g fill="#89AD43" fillRule="nonzero">
                    <path d="M376 375.96c-10.984 0-21.93.04-32.914.04h-47.15..."></path>
                  </g>
                </svg>
              </a>
            </div>
          </div>
          <div className="c-footer__logo-container" data-bp="text-right">
            <div className="o-logo c-footer__logo">
              <a href="https://southleft.com" className="o-logo__link">
                <img className="o-logo__image" src="https://southleft.com/wp-content/themes/southleft/resources/images/logo-mark.svg" alt="Southleft, LLC" />
              </a>
            </div>
          </div>
        </div>
        <nav role="navigation" className="c-footer-nav">
          <ul className="c-footer-nav__parent-list">
            <li className="c-footer-nav__parent-list-item">
              <a className="o-link c-footer-nav__link" href="/site-map/" target="_self">
                <span>Site Map</span>
              </a>
            </li>
            <li className="c-footer-nav__parent-list-item">
              <a className="o-link c-footer-nav__link" href="/privacy-policy/" target="_self">
                <span>Privacy Policy</span>
              </a>
            </li>
            <li className="c-footer-nav__parent-list-item">
              <a className="o-link c-footer-nav__link" href="/cookie-policy/" target="_self">
                <span>Cookie Policy</span>
              </a>
            </li>
          </ul>
        </nav>
        <p className="c-footer__copy">© 2025 Southleft, LLC</p>
        <p className="u-font--xs u-text-color--gray">
          <em>“Character is how you treat others who can do nothing for you.” –Martin Luther King Jr.</em>
        </p>
      </div>
    </div>
    <hr />
  </div>
</footer>
    </div>
  );
};

export default App;
