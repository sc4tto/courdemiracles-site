# WEB.01 — Temi grafici opzionali

Il portale conserva il suo layout Unix Atelier e la navigazione esistente.
Nessuna modifica a motore semantico, applicazioni, API, contenuti o collegamenti.

- **Originale**: stile corrente, attivo alla prima visita; nessun attributo tema.
- **Ibrido**: grafite, carta calda, blu tecnico e accenti arancio.
- **Speculative**: tavolo chiaro, griglia di disegno e gerarchia grafica più editoriale.

Il menu Tema è nella barra superiore. La scelta è locale al browser, memorizzata
con la chiave `cdm.web.theme.v1`, e condivisa dalle tre pagine del portale.
Con JavaScript disattivato i temi non si attivano e il menu resta nascosto.

## Iterazione e ripristino
- `css/web-themes.css`: palette centralizzate, regole opzionali e responsive.
- `js/web-themes.js`: cambio tema, memorizzazione, ripristino.
- Nessun nuovo asset remoto, libreria o dipendenza.
- Le applicazioni esterne e la grafica interna del canvas 3D non vengono modificate.
- Selezionare Originale per ripristinare lo stile corrente. È sufficiente
  rimuovere i due riferimenti ai file e il controllo dalle pagine per eliminare
  questa funzionalità.
- La griglia è un riferimento grafico, non una rappresentazione quotata né una
  dichiarazione di conformità UNI.

Verificare tutte e tre le opzioni, persistenza dopo reload, navigazione,
mobile, modalità tastiera e i collegamenti alle applicazioni prima di approvare
una pubblicazione. Il tema non deve modificare URL, contenuti o stato funzionale.
