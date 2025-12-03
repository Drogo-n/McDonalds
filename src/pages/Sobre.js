import styles from './Sobre.module.css';

function Sobre() {
  return (
    <section className={styles.about}>
      <h1>Nossa História</h1>
      <p>
        Nossa lanchonete nasceu da paixão por hambúrgueres bem feitos e por
        receber bem as pessoas. Começamos com um pequeno balcão e algumas mesas,
        sempre focados em servir comida quentinha e saborosa.
      </p>

      <div className={styles.grid}>
        <div className={styles.card}>
          <h2>Do pequeno balcão à cidade inteira</h2>
          <p>
            Com o tempo, o nosso cardápio cresceu e hoje atendemos famílias
            inteiras, amigos e quem procura uma refeição rápida sem abrir mão do
            sabor.
          </p>
        </div>
        <div className={styles.card}>
          <h2>Qualidade em primeiro lugar</h2>
          <p>
            Investimos em ingredientes selecionados e em uma equipe treinada
            para garantir o mesmo padrão de qualidade todos os dias.
          </p>
        </div>
        <div className={styles.card}>
          <h2>Um lugar para criar memórias</h2>
          <p>
            Aniversários, encontros ou apenas uma pausa no dia a dia: queremos
            que cada visita seja uma lembrança boa para você e sua família.
          </p>
        </div>
      </div>
    </section>
  );
}

export default Sobre;
