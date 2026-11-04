import { Icon } from "@/components/portfolio/Icon";

export function Contact() {
  return (
    <section className="contact-section" id="contact">
      <h2 className="page-title">Contact</h2>
      <div className="contact-intro"><h3>함께 만들고, 함께 개선하고 싶습니다.</h3><p>React·React Native 개발과 협업에 관한 이야기를 기다립니다.<br />아래 이메일이나 GitHub에서 연락하실 수 있습니다.</p></div>
      <div className="contact-options">
        <a className="contact-option" href="mailto:rnalswl96@naver.com"><span className="icon-box"><Icon name="mail" /></span><div><span>Email</span><strong>rnalswl96@naver.com</strong></div><Icon name="arrow" /></a>
        <a className="contact-option" href="https://github.com/99minji" target="_blank" rel="noreferrer"><span className="icon-box"><Icon name="github" /></span><div><span>GitHub</span><strong>github.com/99minji</strong></div><Icon name="arrow" /></a>
      </div>
      <p className="contact-closing">사용하기 좋은 화면과 꾸준히 개선되는 서비스를 만들고 싶습니다.</p>
    </section>
  );
}
