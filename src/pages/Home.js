import Cartao from '../components/Cartao';
import styles from './Home.module.css';

//info do objeto em cartao.js
function Home() {
  const unidade = {
    titulo: 'Unidade Castanheira',
    endereco: 'BR-316, s/n - lojas 212/213 - Castanheira, Belém - PA',
    horario: 'Todos os dias, 10h às 22h',
    descricao: 'Um lugar para toda a família aproveitar seus lanches favoritos.',
    destaque: true,
  };

  return (
    <section className={styles.hero}>
      <div className={styles.heroText}>
        <h1>Bem-vindo ao McDonalds!</h1>
        <p>
          Uma página para simular um site do McDonalds!
        </p>

      </div>

      <div className={styles.featured}>
        <h2>Informações:</h2>
        <Cartao {...unidade} />
      </div>
    </section>
  );
}

export default Home;
