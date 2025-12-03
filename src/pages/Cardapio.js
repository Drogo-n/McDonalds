import Cartao from '../components/Cartao';
import styles from './Cursos.module.css';

const itensCardapio = [
  {
    titulo: 'Combo Clássico',
    endereco: 'Hambúrguer + Batata Média + Refrigerante',
    horario: 'R$ 24,90',
    descricao: 'Nosso combo mais pedido, com o sabor tradicional de sempre.',
  },
  {
    titulo: 'Combo Duplo',
    endereco: 'Duplo Burger + Batata Grande + Refrigerante',
    horario: 'R$ 32,90',
    descricao: 'Dois hambúrgueres suculentos para quem tem muita fome.',
  },
  {
    titulo: 'Combo Mclanche Feliz',
    endereco: 'Mini Burger + Batata Pequena + Suco + Brinquedo',
    horario: 'R$ 21,90',
    descricao: 'Pensado para os pequenos, com brinquedo colecionável.',
  },
  {
    titulo: 'Milk-shake Especial',
    endereco: 'Chocolate, Morango ou Baunilha',
    horario: 'a partir de R$ 12,90',
    descricao: 'Cremoso e gelado, perfeito para acompanhar qualquer lanche.',
  },
];

function Cardapio() {
  return (
    <section className={styles.courses}>
      <header className={styles.header}>
        <h1>Cardápio</h1>
        <p>Escolha seu combo favorito e aproveite nossos lanches especiais.</p>
      </header>

      <div className={styles.grid}>
        {itensCardapio.map((item) => (
          <Cartao key={item.titulo} {...item} />
        ))}
      </div>
    </section>
  );
}

export default Cardapio;
