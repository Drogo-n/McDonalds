import styles from './Contato.module.css';

function Contato() {
  const handleSubmit = (event) => {
    event.preventDefault();
    alert('Mensagem enviada! (somente demonstração)');
  };

  return (
    <section className={styles.contact}>
      <h1>Contato</h1>
      <p>
        Fale com a nossa lanchonete para tirar dúvidas sobre o cardápio,
        pedidos ou sugestões de melhoria.
      </p>

      <form className={styles.form} onSubmit={handleSubmit}>
        <div className={styles.field}>
          <label htmlFor="nome">Nome</label>
          <input id="nome" name="nome" type="text" required />
        </div>

        <div className={styles.field}>
          <label htmlFor="email">E-mail</label>
          <input id="email" name="email" type="email" required />
        </div>

        <div className={styles.field}>
          <label htmlFor="assunto">Assunto</label>
          <input id="assunto" name="assunto" type="text" required />
        </div>

        <div className={styles.field}>
          <label htmlFor="mensagem">Mensagem</label>
          <textarea id="mensagem" name="mensagem" rows="4" required />
        </div>

        <button type="submit" className={styles.button}>
          Enviar mensagem
        </button>
      </form>
    </section>
  );
}

export default Contato;
