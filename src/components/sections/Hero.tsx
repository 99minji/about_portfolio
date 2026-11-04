import Link from "next/link";

export function Hero() {
  return (
    <section className="hero shell" aria-labelledby="hero-title">
      <div className="hero-copy">
        <h1 id="hero-title">
          화면과 기능별 조건을 살피고
          <br />
          반복되는 UI를 함께 쓰도록
          <br />
          만드는 개발자입니다.
        </h1>
        <p className="hero-intro">
          Frontend Developer
          <br />
          구민지입니다.
        </p>
        <p className="hero-stack">React · TypeScript · React Native</p>
        <Link className="text-link" href="#work">
          프로젝트 보기 <span aria-hidden="true">↓</span>
        </Link>
      </div>
      <div className="hero-signature" aria-hidden="true">
        <span>01</span>
        <p>Interfaces that connect users, data, and meaningful interactions.</p>
      </div>
    </section>
  );
}
