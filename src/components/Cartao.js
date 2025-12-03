import styles from './Cartao.module.css';

function Cartao({ titulo, endereco, horario, descricao, destaque = false }) {
  return (
    <article
      className={destaque ? `${styles.card} ${styles.highlight}` : styles.card}
    >
      <h3 className={styles.title}>{titulo}</h3>
      <p className={styles.meta}>
        <span>{endereco}</span> • <span>{horario}</span>
      </p>
      <p className={styles.description}>{descricao}</p>
    </article>
  );
}

export default Cartao;
