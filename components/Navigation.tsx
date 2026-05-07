
export default function Navigation() {
  return (
    <div className="navigation">
      <a href="/" className="btn_logo w-inline-block">
        <img
          src="/images/logo_us-united_white_cropped.svg"
          loading="eager"
          alt=""
          className="img_logo"
        />
      </a>
      <div className="links-wrapper">
        <a href="/#our-mission" className="nav-link">OUR MISSION</a>
        <a href="/unity-pledge" className="nav-link">PLEDGE</a>
        <a href="/#what-we-do" className="nav-link">WHAT WE DO</a>
        <a href="/30-for-us" className="nav-link">30 for US</a>
        <a href="/#who-we-are-2" className="nav-link">WHO WE ARE</a>
        <a href="/holiday-spectacular" className="nav-link">HOLIDAY SPECTACULAR</a>
        <a href="/unity-in-action-road-trip" id="Road-Trip" className="nav-link">ROAD TRIP</a>
        <a href="/us-national-unity-day" id="Road-Trip" className="nav-link">NATIONAL UNITY DAY</a>
        <a
          href="https://us-united-org.myshopify.com/"
          target="_blank"
          className="donate-btn_navbar w-button"
        >
          donate
        </a>
      </div>
      <div
        data-w-id="426b004a-4a89-d288-59e0-d42e1665fd20"
        data-is-ix2-target="1"
        className="icn_nav"
        data-animation-type="lottie"
        data-src="/documents/icn_menu_white.json"
        data-loop="0"
        data-direction="1"
        data-autoplay="0"
        data-renderer="svg"
        data-default-duration="10"
        data-duration="0"
        data-loading="eager"
        data-ix2-initial-state="10"
      ></div>
    </div>
  );
}
