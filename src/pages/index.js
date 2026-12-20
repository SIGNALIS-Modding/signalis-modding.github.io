import Link from '@docusaurus/Link';
import useBaseUrl from '@docusaurus/useBaseUrl';
import Layout from '@theme/Layout';

export default function Home() {
  return (
    <Layout description="Guides for SIGNALIS mods">
      <main className="home">
        <img className="home__logo" src={useBaseUrl('/img/logo.png')} alt="SIGNALIS Modding logo" />
        <h1>SIGNALIS Modding</h1>
        <p>Guides for SIGNALIS mods</p>
        <Link className="home__button" to="/SignaLIS-wiki/">
          <img src={useBaseUrl('/img/signalis-wiki.png')} alt="" />
          <span>
            <strong>SignaLIS Wiki</strong>
            <small>Add your own language to the game</small>
          </span>
        </Link>
      </main>
    </Layout>
  );
}
