// Contenuti di partenza: Teoria della Finanza.
// Testo semplice con **grassetto**, elenchi "- " e formule LaTeX tra $...$ o $$...$$.
const R = String.raw;
window.TDF = {
materia: { id: 'tdf', nome: 'Teoria della Finanza', minuti: 120, nEs: 3, nDom: 4 },

temi: [
{ id: 'tdf-inter', ord: 1, titolo: 'Consumo e investimento nel tempo', fig: 'inter',
  intuizione: R`Hai risorse oggi e domani e un mercato in cui prestare o prendere a prestito al tasso $r$. Il mercato separa **quando incassi** da **quando consumi**: conta solo il valore attuale delle risorse. Se puoi anche investire in un progetto reale, prima massimizzi la ricchezza, poi scegli come distribuirla nel tempo.`,
  sezioni: [
  { t: 'Il problema a due periodi', c: R`L'agente ha dotazioni $y_0, y_1$, sconta il futuro con $\beta\in(0,1)$ e risolve
$$\max_{c_0,c_1}\; u(c_0)+\beta u(c_1)\quad\text{s.v.}\quad c_0+\frac{c_1}{1+r}=y_0+\frac{y_1}{1+r}\equiv W$$
Il vincolo dice che il valore attuale dei consumi è uguale al valore attuale delle risorse. Nel piano $(c_0,c_1)$ è una retta di pendenza $-(1+r)$ che passa per la dotazione.` },
  { t: "L'equazione di Eulero", c: R`$$u'(c_0)=\beta(1+r)\,u'(c_1)$$
Rinunciare a un'unità oggi costa $u'(c_0)$; domani rende $(1+r)$ unità, che valgono $\beta(1+r)u'(c_1)$. All'ottimo i due valori coincidono.

- Se $\beta(1+r)=1$ il consumo è costante.
- Se $\beta(1+r)>1$ il consumo cresce nel tempo.
- Se $\beta(1+r)<1$ il consumo decresce.` },
  { t: "Ricavare l'equazione di Eulero", dim: true, c: R`Scrivi la Lagrangiana:
$$\mathcal L=u(c_0)+\beta u(c_1)+\lambda\left(W-c_0-\frac{c_1}{1+r}\right)$$
Le condizioni del primo ordine sono
$$u'(c_0)=\lambda,\qquad \beta u'(c_1)=\frac{\lambda}{1+r}$$
Sostituendo $\lambda=u'(c_0)$ nella seconda: $\beta(1+r)u'(c_1)=u'(c_0)$. Poiché $u$ è concava e il vincolo è lineare, le condizioni sono anche sufficienti.` },
  { t: 'Casi con soluzione esplicita', c: R`**Utilità logaritmica**, $u(c)=\ln c$:
$$c_0^*=\frac{W}{1+\beta},\qquad c_1^*=\beta(1+r)c_0^*$$
**Utilità CRRA**, $u(c)=\dfrac{c^{1-\gamma}}{1-\gamma}$: dall'Eulero $\dfrac{c_1}{c_0}=[\beta(1+r)]^{1/\gamma}$, quindi
$$c_0^*=\frac{W}{1+\beta^{1/\gamma}(1+r)^{\frac{1}{\gamma}-1}}$$
$1/\gamma$ è l'**elasticità di sostituzione intertemporale**: misura quanto la crescita del consumo reagisce al tasso.` },
  { t: 'Effetto di un aumento del tasso', c: R`Con dotazione futura nulla:

- **effetto sostituzione**: il consumo oggi diventa più caro, si risparmia di più;
- **effetto reddito**: il risparmiatore è più ricco, consuma di più oggi.

Con $\gamma<1$ prevale la sostituzione, con $\gamma>1$ il reddito, con utilità logaritmica ($\gamma=1$) si compensano. Se $y_1>0$, un tasso più alto riduce anche il valore attuale della dotazione futura.` },
  { t: 'Separazione di Fisher', c: R`Se l'agente può investire $I$ in una tecnologia che rende $f(I)$ domani, con $f$ concava, l'investimento ottimo soddisfa
$$f'(I^*)=1+r$$
e **non dipende dalle preferenze**. Due soci con gusti diversi concordano sull'investimento e poi usano il mercato dei capitali per ottenere il profilo di consumo preferito. Serve un mercato perfetto: stesso tasso per prestare e prendere a prestito, nessun costo di transazione.` },
  { t: 'Dimostrazione della separazione', dim: true, c: R`Con l'investimento il vincolo diventa
$$c_0+\frac{c_1}{1+r}=\underbrace{y_0+\frac{y_1}{1+r}}_{\text{dotazione}}+\underbrace{\frac{f(I)}{1+r}-I}_{VAN(I)}$$
$I$ entra solo attraverso il VAN. L'utilità ottimizzata è crescente nella ricchezza $W$, quindi qualunque agente sceglie l'$I$ che massimizza $VAN(I)$:
$$\frac{f'(I)}{1+r}-1=0\;\Rightarrow\; f'(I^*)=1+r$$
La funzione $u$ non compare: la scelta produttiva è separata da quella di consumo.` } ],
  formule: [
  { n: 'Vincolo intertemporale', x: R`c_0+\frac{c_1}{1+r}=y_0+\frac{y_1}{1+r}`, q: 'Sempre, come punto di partenza' },
  { n: 'Equazione di Eulero', x: R`u'(c_0)=\beta(1+r)u'(c_1)`, q: 'Condizione di ottimo interna' },
  { n: 'Consumo con utilità log', x: R`c_0^*=\frac{W}{1+\beta}`, q: 'Solo con u = ln c' },
  { n: 'Crescita del consumo CRRA', x: R`\frac{c_1}{c_0}=[\beta(1+r)]^{1/\gamma}`, q: 'Utilità CRRA, senza rischio' },
  { n: 'Investimento ottimo', x: R`f'(I^*)=1+r`, q: 'Mercato dei capitali perfetto' } ] },

{ id: 'tdf-utilita', ord: 2, titolo: 'Utilità attesa e avversione al rischio', fig: 'util',
  intuizione: R`Chi è avverso al rischio preferisce incassare con certezza la media di una lotteria piuttosto che giocarla. Questo equivale ad avere un'utilità **concava**: perdere 10 pesa più di quanto valga guadagnare 10.`,
  sezioni: [
  { t: 'Criterio di von Neumann e Morgenstern', c: R`Se le preferenze sulle lotterie soddisfano completezza, transitività, continuità e **indipendenza**, sono rappresentate da
$$U(L)=\mathbb E[u(\tilde w)]=\sum_s p_s\,u(w_s)$$
La funzione $u$ è unica a meno di trasformazioni affini crescenti $a+bu$, con $b>0$.` },
  { t: 'Equivalente certo e premio per il rischio', c: R`L'**equivalente certo** $CE$ è la somma sicura indifferente alla lotteria; il **premio per il rischio** $\pi$ è quanto si rinuncia in media per eliminarla:
$$u(CE)=\mathbb E[u(\tilde w)],\qquad \pi=\mathbb E[\tilde w]-CE$$
Per la disuguaglianza di Jensen, $u$ concava implica $\mathbb E[u(\tilde w)]\le u(\mathbb E[\tilde w])$, quindi $\pi\ge 0$.` },
  { t: 'Misure di Arrow e Pratt', c: R`Avversione **assoluta** e **relativa**:
$$A(w)=-\frac{u''(w)}{u'(w)},\qquad R(w)=w\,A(w)$$
- **CARA**: $u=-e^{-aw}$, con $A=a$ costante. La somma investita nel rischioso non dipende dalla ricchezza.
- **CRRA**: $u=\frac{w^{1-\gamma}}{1-\gamma}$, con $R=\gamma$ costante. La quota investita non dipende dalla ricchezza.
- **Quadratica**: $u=w-\frac b2w^2$, con $A$ crescente e utilità decrescente oltre $1/b$: poco realistica, ma porta alla media-varianza.` },
  { t: "Ricavare l'approssimazione di Arrow e Pratt", dim: true, c: R`Sia $\tilde w=\bar w+\tilde\varepsilon$ con $\mathbb E[\tilde\varepsilon]=0$ e varianza $\sigma^2$. Definizione di $\pi$:
$$u(\bar w-\pi)=\mathbb E[u(\bar w+\tilde\varepsilon)]$$
Sviluppa il lato sinistro al primo ordine e il destro al secondo:
$$u(\bar w)-\pi u'(\bar w)\approx u(\bar w)+\tfrac12\sigma^2u''(\bar w)$$
Semplificando:
$$\pi\approx\tfrac12\,\sigma^2\,A(\bar w)$$
Vale per rischi piccoli: più la lotteria è ampia, più l'errore cresce.` } ],
  formule: [
  { n: 'Equivalente certo', x: R`CE=u^{-1}\big(\mathbb E[u(\tilde w)]\big)`, q: 'Sempre, se u è invertibile' },
  { n: 'Premio per il rischio', x: R`\pi=\mathbb E[\tilde w]-CE`, q: 'Definizione' },
  { n: 'Approssimazione di Arrow e Pratt', x: R`\pi\approx\tfrac12\sigma^2A(\bar w)`, q: 'Rischi piccoli' },
  { n: 'Avversione assoluta', x: R`A(w)=-\frac{u''(w)}{u'(w)}`, q: 'Costante con CARA' },
  { n: 'Avversione relativa', x: R`R(w)=-\frac{w\,u''(w)}{u'(w)}`, q: 'Costante con CRRA' } ] },

{ id: 'tdf-dom', ord: 3, titolo: 'Dominanza stocastica', fig: 'dom',
  intuizione: R`Permette di ordinare due investimenti **senza conoscere** la funzione di utilità. Il primo ordine convince chiunque preferisca più a meno; il secondo convince chiunque sia avverso al rischio. È un ordinamento parziale: spesso due titoli non sono confrontabili.`,
  sezioni: [
  { t: 'Primo ordine (FSD)', c: R`$A$ domina $B$ al primo ordine se
$$F_A(x)\le F_B(x)\quad\forall x$$
con disuguaglianza stretta in almeno un punto. Equivale a $\mathbb E[u(A)]\ge\mathbb E[u(B)]$ per ogni $u$ **non decrescente**. Le due funzioni di ripartizione non si incrociano mai. Implica $\mathbb E[A]>\mathbb E[B]$, ma una media maggiore non basta.` },
  { t: 'Secondo ordine (SSD)', c: R`$A$ domina $B$ al secondo ordine se
$$S(x)=\int_{-\infty}^{x}\big[F_B(t)-F_A(t)\big]dt\ge 0\quad\forall x$$
Equivale a $\mathbb E[u(A)]\ge\mathbb E[u(B)]$ per ogni $u$ non decrescente e **concava**. Condizione necessaria: $\mathbb E[A]\ge\mathbb E[B]$. FSD implica SSD, non il contrario.` },
  { t: 'Mean preserving spread', c: R`A parità di media, $A$ domina $B$ al secondo ordine se e solo se
$$B\overset{d}{=}A+\tilde\varepsilon,\qquad \mathbb E[\tilde\varepsilon\mid A]=0$$
cioè $B$ è $A$ più un disturbo a media nulla (Rothschild e Stiglitz). La varianza di $B$ è maggiore, ma una varianza maggiore da sola **non** basta a provare la dominanza.` },
  { t: 'Dimostrazione: FSD e utilità crescenti', dim: true, c: R`Con supporto $[a,b]$ e $u$ derivabile, integra per parti:
$$\mathbb E[u(A)]=\int_a^b u\,dF_A=u(b)-\int_a^b u'(x)F_A(x)\,dx$$
Sottraendo l'espressione analoga per $B$:
$$\mathbb E[u(A)]-\mathbb E[u(B)]=\int_a^b u'(x)\,[F_B(x)-F_A(x)]\,dx$$
Se $F_A\le F_B$ e $u'\ge0$, l'integrale è non negativo. Per il secondo ordine si integra per parti ancora una volta, ottenendo
$$u'(b)S(b)-\int_a^b u''(x)S(x)\,dx$$
che è non negativo se $u'\ge0$, $u''\le0$ e $S\ge0$.` },
  { t: 'Il caso normale', c: R`Se $A$ e $B$ sono normali:

- **FSD**: $\mu_A>\mu_B$ e $\sigma_A=\sigma_B$;
- **SSD**: $\mu_A\ge\mu_B$ e $\sigma_A\le\sigma_B$, con almeno una stretta.

Con varianze diverse le due funzioni di ripartizione si incrociano sempre una volta, quindi l'FSD è impossibile.` } ],
  formule: [
  { n: 'Dominanza di primo ordine', x: R`F_A(x)\le F_B(x)\;\;\forall x`, q: 'Utilità non decrescenti' },
  { n: 'Dominanza di secondo ordine', x: R`\int_{-\infty}^{x}[F_B-F_A]\,dt\ge0\;\;\forall x`, q: 'Utilità crescenti e concave' },
  { n: 'Mean preserving spread', x: R`B\overset{d}{=}A+\tilde\varepsilon,\;\;\mathbb E[\tilde\varepsilon|A]=0`, q: 'Stessa media' } ] },

{ id: 'tdf-port', ord: 4, titolo: 'Scelta di portafoglio', fig: 'front',
  intuizione: R`Combinare titoli non perfettamente correlati riduce il rischio senza ridurre in proporzione il rendimento. Con un titolo privo di rischio tutti scelgono **lo stesso portafoglio rischioso**, quello di tangenza, e cambiano solo quanto ne comprano.`,
  sezioni: [
  { t: 'Rendimento e varianza', c: R`Con pesi $w$ tali che $w'\mathbf 1=1$:
$$\mu_p=w'\mu,\qquad \sigma_p^2=w'\Sigma w$$
Con due titoli:
$$\sigma_p^2=w^2\sigma_1^2+(1-w)^2\sigma_2^2+2w(1-w)\rho\,\sigma_1\sigma_2$$` },
  { t: 'Portafoglio di minima varianza', c: R`$$w_{MV}=\frac{\Sigma^{-1}\mathbf 1}{\mathbf 1'\Sigma^{-1}\mathbf 1},\qquad \sigma^2_{MV}=\frac{1}{\mathbf 1'\Sigma^{-1}\mathbf 1}$$
Con due titoli:
$$w_1=\frac{\sigma_2^2-\sigma_{12}}{\sigma_1^2+\sigma_2^2-2\sigma_{12}}$$
Proprietà utile: la covarianza di **qualsiasi** titolo con il portafoglio di minima varianza è uguale a $\sigma^2_{MV}$.` },
  { t: 'Frontiera efficiente', c: R`Definisci $A=\mathbf 1'\Sigma^{-1}\mu$, $B=\mu'\Sigma^{-1}\mu$, $C=\mathbf 1'\Sigma^{-1}\mathbf 1$ e $D=BC-A^2$. La varianza minima per un dato rendimento $\mu_p$ è
$$\sigma_p^2=\frac{C\mu_p^2-2A\mu_p+B}{D}$$
una parabola nel piano $(\sigma^2,\mu)$ e un'iperbole nel piano $(\sigma,\mu)$. La parte efficiente è quella sopra $\mu_{MV}=A/C$.` },
  { t: 'Sviluppo della frontiera con Lagrange', dim: true, c: R`$$\min_w \tfrac12w'\Sigma w\quad\text{s.v.}\quad w'\mu=\mu_p,\;w'\mathbf 1=1$$
Dalle condizioni del primo ordine: $w=\lambda\Sigma^{-1}\mu+\gamma\Sigma^{-1}\mathbf 1$. Imponendo i vincoli:
$$\lambda B+\gamma A=\mu_p,\qquad \lambda A+\gamma C=1$$
da cui
$$\lambda=\frac{C\mu_p-A}{D},\qquad \gamma=\frac{B-A\mu_p}{D}$$
Poiché $\sigma_p^2=w'\Sigma w=\lambda\mu_p+\gamma$, sostituendo si ottiene la formula della frontiera. I pesi sono lineari in $\mu_p$: due portafogli di frontiera generano tutti gli altri (**separazione in due fondi**).` },
  { t: 'Titolo privo di rischio e tangenza', c: R`Con $r_f$ la frontiera diventa una retta, la **Capital Allocation Line**:
$$\mathbb E[R_p]=r_f+\underbrace{\frac{\mathbb E[R_T]-r_f}{\sigma_T}}_{\text{indice di Sharpe}}\sigma_p$$
Il portafoglio di tangenza è
$$w_T=\frac{\Sigma^{-1}(\mu-r_f\mathbf 1)}{\mathbf 1'\Sigma^{-1}(\mu-r_f\mathbf 1)}$$` },
  { t: 'Quota ottima nel rischioso', c: R`Con $U=\mathbb E[R_p]-\frac a2\sigma_p^2$ e quota $\alpha$ nel portafoglio rischioso:
$$\alpha^*=\frac{\mathbb E[R]-r_f}{a\,\sigma^2}$$
Con CARA e rendimenti normali vale la stessa forma, ma per la **somma** investita. Un agente avverso al rischio detiene sempre una quota positiva se il premio atteso è positivo.` } ],
  formule: [
  { n: 'Minima varianza, due titoli', x: R`w_1=\frac{\sigma_2^2-\sigma_{12}}{\sigma_1^2+\sigma_2^2-2\sigma_{12}}`, q: 'Senza vincoli sui pesi' },
  { n: 'Minima varianza, N titoli', x: R`w=\frac{\Sigma^{-1}\mathbf 1}{\mathbf 1'\Sigma^{-1}\mathbf 1}`, q: 'Σ invertibile' },
  { n: 'Portafoglio di tangenza', x: R`w_T=\frac{\Sigma^{-1}(\mu-r_f\mathbf 1)}{\mathbf 1'\Sigma^{-1}(\mu-r_f\mathbf 1)}`, q: 'Con titolo privo di rischio' },
  { n: 'Quota ottima media-varianza', x: R`\alpha^*=\frac{\mathbb E[R]-r_f}{a\,\sigma^2}`, q: 'Un titolo rischioso o fondo di tangenza' },
  { n: 'Indice di Sharpe', x: R`S=\frac{\mathbb E[R_p]-r_f}{\sigma_p}`, q: 'Pendenza della CAL' },
  { n: 'Frontiera efficiente', x: R`\sigma_p^2=\frac{C\mu_p^2-2A\mu_p+B}{D}`, q: 'Solo titoli rischiosi' } ] },

{ id: 'tdf-capm', ord: 5, titolo: 'CAPM', fig: 'sml',
  intuizione: R`Se tutti detengono lo stesso portafoglio rischioso, in equilibrio quel portafoglio è il mercato. Il rischio che viene remunerato è solo quello che un titolo **aggiunge al mercato**, misurato dal beta. Il rischio diversificabile non ha premio.`,
  sezioni: [
  { t: 'Ipotesi e risultato', c: R`Investitori media-varianza, aspettative omogenee, stesso orizzonte, prestiti al tasso $r_f$, mercati senza attriti. Allora
$$\mathbb E[R_i]=r_f+\beta_i\big(\mathbb E[R_M]-r_f\big),\qquad \beta_i=\frac{\mathrm{Cov}(R_i,R_M)}{\sigma_M^2}$$` },
  { t: 'CML e SML', c: R`- **Capital Market Line**: rendimento atteso contro $\sigma$. Vale solo per i portafogli **efficienti**.
- **Security Market Line**: rendimento atteso contro $\beta$. Vale per **ogni** titolo e portafoglio.

Un titolo sopra la SML ha $\alpha>0$: rende più del dovuto, è **sottovalutato**. Sotto la SML è sopravvalutato.` },
  { t: 'Dimostrazione del CAPM', dim: true, c: R`Prendi un portafoglio con peso $x$ nel titolo $i$ e $1-x$ nel mercato. Le derivate rispetto a $x$ valutate in $x=0$ sono
$$\frac{d\mu_p}{dx}=\mathbb E[R_i]-\mathbb E[R_M],\qquad \frac{d\sigma_p}{dx}=\frac{\sigma_{iM}-\sigma_M^2}{\sigma_M}$$
In equilibrio il mercato è il portafoglio di tangenza, quindi la curva deve avere in $M$ la pendenza della CML:
$$\frac{\big(\mathbb E[R_i]-\mathbb E[R_M]\big)\sigma_M}{\sigma_{iM}-\sigma_M^2}=\frac{\mathbb E[R_M]-r_f}{\sigma_M}$$
Risolvendo per $\mathbb E[R_i]$ si ottiene $\mathbb E[R_i]=r_f+\frac{\sigma_{iM}}{\sigma_M^2}(\mathbb E[R_M]-r_f)$.` },
  { t: 'Rischio sistematico e specifico', c: R`Dalla regressione $R_i-r_f=\beta_i(R_M-r_f)+\varepsilon_i$:
$$\sigma_i^2=\underbrace{\beta_i^2\sigma_M^2}_{\text{sistematico}}+\underbrace{\sigma^2_{\varepsilon_i}}_{\text{specifico}}$$
Il beta di un portafoglio è la media ponderata dei beta. $R^2=\beta_i^2\sigma_M^2/\sigma_i^2$.` },
  { t: 'Il CAPM come formula di prezzo', c: R`Per un payoff $\tilde X$ con prezzo $P$, poiché $R=\tilde X/P-1$:
$$P=\frac{\mathbb E[\tilde X]-\lambda\,\mathrm{Cov}(\tilde X,R_M)}{1+r_f},\qquad \lambda=\frac{\mathbb E[R_M]-r_f}{\sigma_M^2}$$
Il numeratore è l'equivalente certo del payoff. Questa forma evita la circolarità: il beta del rendimento dipende dal prezzo, la covarianza del payoff no.` } ],
  formule: [
  { n: 'CAPM', x: R`\mathbb E[R_i]=r_f+\beta_i(\mathbb E[R_M]-r_f)`, q: 'Ogni titolo in equilibrio' },
  { n: 'Beta', x: R`\beta_i=\frac{\mathrm{Cov}(R_i,R_M)}{\sigma_M^2}=\rho_{iM}\frac{\sigma_i}{\sigma_M}`, q: 'Definizione' },
  { n: 'Capital Market Line', x: R`\mathbb E[R_p]=r_f+\frac{\mathbb E[R_M]-r_f}{\sigma_M}\sigma_p`, q: 'Solo portafogli efficienti' },
  { n: 'Prezzo con equivalente certo', x: R`P=\frac{\mathbb E[X]-\lambda\mathrm{Cov}(X,R_M)}{1+r_f}`, q: 'Quando è dato il payoff' },
  { n: 'Scomposizione del rischio', x: R`\sigma_i^2=\beta_i^2\sigma_M^2+\sigma_{\varepsilon_i}^2`, q: 'Modello di mercato' } ] },

{ id: 'tdf-arb', ord: 6, titolo: 'Arbitraggio e prezzi di stato',
  intuizione: R`Due strategie con gli stessi payoff devono avere lo stesso prezzo, altrimenti si guadagna senza rischio. Da questa sola idea nascono replica, prezzi di stato, probabilità neutrali al rischio e fattore stocastico di sconto: sono **quattro modi di scrivere lo stesso prezzo**.`,
  sezioni: [
  { t: 'Prezzi di stato', c: R`Il titolo di Arrow e Debreu dello stato $s$ paga 1 in $s$ e 0 altrove; il suo prezzo è $q_s$. Allora ogni payoff vale
$$P=\sum_s q_s X_s,\qquad \sum_s q_s=\frac{1}{1+r_f}$$` },
  { t: 'Teoremi fondamentali', c: R`- **Primo**: non esistono arbitraggi se e solo se esiste un vettore di prezzi di stato **strettamente positivi**.
- **Secondo**: in assenza di arbitraggio, il mercato è completo se e solo se quel vettore è **unico**. Con $S$ stati servono $S$ titoli dai payoff linearmente indipendenti.` },
  { t: 'Quattro forme equivalenti', c: R`$$P=\sum_s q_sX_s=\frac{\mathbb E^{Q}[X]}{1+r_f}=\mathbb E[mX]$$
con
$$p_s^{Q}=q_s(1+r_f),\qquad m_s=\frac{q_s}{p_s}$$
$m$ è il fattore stocastico di sconto (SDF). Le probabilità $p^Q$ non sono quelle vere: danno più peso agli stati in cui il denaro vale di più.` },
  { t: 'Dal SDF al premio per il rischio', dim: true, c: R`Da $1=\mathbb E[mR]$, con $R$ rendimento lordo, e dalla definizione di covarianza:
$$1=\mathbb E[m]\mathbb E[R]+\mathrm{Cov}(m,R)$$
Per il titolo privo di rischio $R_f=1/\mathbb E[m]$. Moltiplicando per $R_f$:
$$\mathbb E[R]-R_f=-R_f\,\mathrm{Cov}(m,R)$$
Un titolo che rende poco quando $m$ è alto, cioè nei periodi cattivi, ha covarianza negativa e deve offrire un premio positivo.` },
  { t: 'Replica nel modello binomiale', c: R`Con sottostante $S_0\to\{S_u,S_d\}$ e derivato $\{V_u,V_d\}$:
$$\Delta=\frac{V_u-V_d}{S_u-S_d},\qquad B=\frac{V_u-\Delta S_u}{1+r_f},\qquad V_0=\Delta S_0+B$$
La probabilità neutrale al rischio è $p^Q=\dfrac{(1+r_f)S_0-S_d}{S_u-S_d}$. Le probabilità reali non servono.` } ],
  formule: [
  { n: 'Prezzo con prezzi di stato', x: R`P=\sum_s q_sX_s`, q: 'Mercato senza arbitraggi' },
  { n: 'Prezzo neutrale al rischio', x: R`P=\frac{\mathbb E^Q[X]}{1+r_f}`, q: 'Con probabilità p^Q' },
  { n: 'Fattore stocastico di sconto', x: R`P=\mathbb E[mX],\;\;m_s=\frac{q_s}{p_s}`, q: 'Con probabilità reali' },
  { n: 'Delta di replica', x: R`\Delta=\frac{V_u-V_d}{S_u-S_d}`, q: 'Modello binomiale' },
  { n: 'Premio e SDF', x: R`\mathbb E[R]-R_f=-R_f\mathrm{Cov}(m,R)`, q: 'Rendimenti lordi' } ] },

{ id: 'tdf-lucas', ord: 7, titolo: "L'albero di Lucas e il CCAPM", fig: 'lucas',
  intuizione: R`Un'economia con un agente rappresentativo e un albero che produce frutti non conservabili. In equilibrio si consuma tutto il dividendo, $c_t=d_t$, e il prezzo si aggiusta finché l'agente è contento di detenere l'albero. Così i prezzi si ricavano dai **fondamentali**: preferenze e dividendi.`,
  sezioni: [
  { t: 'Il modello', c: R`L'agente massimizza $\mathbb E_0\sum_t\beta^tu(c_t)$ con vincolo
$$c_t+p_ts_{t+1}=(p_t+d_t)s_t$$
In equilibrio $s_t=1$ e $c_t=d_t$. Il prezzo dell'albero è **ex dividendo**.` },
  { t: 'Equazione di prezzo', c: R`$$p_t=\mathbb E_t\left[\beta\frac{u'(d_{t+1})}{u'(d_t)}\,(p_{t+1}+d_{t+1})\right]$$
Il fattore di sconto è $m_{t+1}=\beta\,\dfrac{u'(c_{t+1})}{u'(c_t)}$: alto quando il consumo futuro è basso.` },
  { t: "Ricavare l'equazione di prezzo", dim: true, c: R`Compra una quota $\epsilon$ in più di albero:

- costo oggi in utilità: $p_t\,u'(c_t)\,\epsilon$;
- beneficio domani: $\beta\,\mathbb E_t[u'(c_{t+1})(p_{t+1}+d_{t+1})]\,\epsilon$.

All'ottimo sono uguali:
$$p_tu'(c_t)=\beta\,\mathbb E_t[u'(c_{t+1})(p_{t+1}+d_{t+1})]$$
Imponi l'equilibrio $c_t=d_t$ e dividi per $u'(d_t)$. Iterando in avanti, con la condizione di trasversalità $\lim_{T}\mathbb E_t[\beta^Tu'(d_{t+T})p_{t+T}]=0$ che esclude le bolle:
$$p_t=\mathbb E_t\sum_{j=1}^\infty\beta^j\frac{u'(d_{t+j})}{u'(d_t)}d_{t+j}$$` },
  { t: 'Caso logaritmico', c: R`Con $u=\ln c$ si ha $\dfrac{u'(d_{t+j})}{u'(d_t)}d_{t+j}=d_t$, quindi
$$p_t=\sum_{j\ge1}\beta^jd_t=\frac{\beta}{1-\beta}d_t$$
Il rapporto prezzo/dividendo è costante **qualunque sia** il processo dei dividendi: l'effetto di dividendi futuri più alti è compensato da un maggiore sconto.` },
  { t: 'Caso CRRA con crescita i.i.d.', c: R`Con $d_{t+1}=G_{t+1}d_t$, $G$ i.i.d., definisci $K=\beta\,\mathbb E[G^{1-\gamma}]<1$:
$$\frac{p_t}{d_t}=\frac{K}{1-K},\qquad R_f=\frac{1}{\beta\,\mathbb E[G^{-\gamma}]},\qquad \mathbb E[R]=\frac{\mathbb E[G]}{K}$$` },
  { t: 'Equity premium puzzle', c: R`Con consumo lognormale:
$$\mathbb E[R]-R_f\approx\gamma\,\mathrm{Cov}(\Delta c,R)$$
Il consumo aggregato varia poco, quindi per spiegare un premio azionario storico di circa il 6% (Mehra e Prescott, 1985) servirebbe un $\gamma$ implausibilmente alto. Un $\gamma$ così alto implicherebbe anche un tasso privo di rischio troppo elevato: è il **risk-free rate puzzle**.` } ],
  formule: [
  { n: 'Equazione di prezzo', x: R`p_t=\mathbb E_t\left[\beta\frac{u'(d_{t+1})}{u'(d_t)}(p_{t+1}+d_{t+1})\right]`, q: 'Equilibrio con c = d' },
  { n: 'Prezzo con utilità log', x: R`p_t=\frac{\beta}{1-\beta}d_t`, q: 'Qualunque processo dei dividendi' },
  { n: 'Prezzo/dividendo CRRA', x: R`\frac{p}{d}=\frac{K}{1-K},\;K=\beta\mathbb E[G^{1-\gamma}]`, q: 'Crescita i.i.d., K < 1' },
  { n: 'Tasso privo di rischio', x: R`R_f=\frac{1}{\beta\,\mathbb E[(c_{t+1}/c_t)^{-\gamma}]}`, q: 'Utilità CRRA' } ] },

{ id: 'tdf-term', ord: 8, titolo: 'Struttura a termine dei tassi', fig: 'term',
  intuizione: R`Ogni scadenza ha il suo tasso. Un titolo con cedole è un **pacchetto di zero coupon**, ciascuno scontato al tasso della propria scadenza. I tassi forward sono i tassi futuri che puoi bloccare oggi combinando zero coupon.`,
  sezioni: [
  { t: 'Tassi spot e fattori di sconto', c: R`$$d_t=\frac{1}{(1+r_t)^t},\qquad P=\sum_{t=1}^{T}C\,d_t+F\,d_T$$
$r_t$ è il rendimento a scadenza dello zero coupon che scade in $t$.` },
  { t: 'Tassi forward', c: R`$$(1+r_t)^t=(1+r_{t-1})^{t-1}(1+f_{t-1,t})\quad\Rightarrow\quad f_{t-1,t}=\frac{d_{t-1}}{d_t}-1$$
Se la curva spot è crescente, il forward sta sopra lo spot; se è decrescente, sotto. È il rapporto tra grandezza marginale e media.` },
  { t: 'Forward e assenza di arbitraggio', dim: true, c: R`Vuoi un prestito da $t-1$ a $t$ a tasso bloccato oggi. Compra 1 zero coupon con scadenza $t-1$ e vendi $d_{t-1}/d_t$ zero coupon con scadenza $t$.

- Oggi: $-d_{t-1}+\frac{d_{t-1}}{d_t}d_t=0$.
- In $t-1$: incassi 1.
- In $t$: paghi $d_{t-1}/d_t$.

Hai ricevuto 1 in $t-1$ e restituisci $d_{t-1}/d_t$ in $t$: il tasso è $f=d_{t-1}/d_t-1$. Ogni altro tasso quotato creerebbe un arbitraggio.` },
  { t: 'Rendimento a scadenza', c: R`Lo **yield** $y$ è l'unico tasso che eguaglia prezzo e flussi:
$$P=\sum_{t=1}^T\frac{C}{(1+y)^t}+\frac{F}{(1+y)^T}$$
È una media complessa dei tassi spot, dipende dalla cedola: due titoli con la stessa scadenza possono avere yield diversi senza che ci sia arbitraggio.` },
  { t: 'Teorie della curva', c: R`- **Aspettative pure**: $f_{t-1,t}=\mathbb E_0[\tilde r_{t-1,t}]$. Una curva crescente segnala tassi attesi in aumento.
- **Preferenza per la liquidità**: $f=\mathbb E[\tilde r]+$ premio positivo, perché chi investe a breve chiede un compenso per allungare.
- **Segmentazione e habitat preferito**: domanda e offerta per scadenza contano; il premio può essere negativo.

Nel modello di equilibrio il prezzo dello zero coupon è $d_t=\mathbb E\left[\beta^t\dfrac{u'(c_t)}{u'(c_0)}\right]$: la curva riflette la crescita attesa e il rischio del consumo.` },
  { t: 'Duration', c: R`$$D=\frac1P\sum_t t\,\frac{CF_t}{(1+y)^t},\qquad \frac{\Delta P}{P}\approx-\frac{D}{1+y}\Delta y$$
Per uno zero coupon $D=T$. La duration cresce con la scadenza (per titoli alla pari o sopra) e diminuisce con cedola e yield.` } ],
  formule: [
  { n: 'Fattore di sconto', x: R`d_t=\frac{1}{(1+r_t)^t}`, q: 'Capitalizzazione annua' },
  { n: 'Tasso forward', x: R`f_{t-1,t}=\frac{(1+r_t)^t}{(1+r_{t-1})^{t-1}}-1`, q: 'Assenza di arbitraggio' },
  { n: 'Bootstrap', x: R`d_T=\frac{P-C\sum_{t<T}d_t}{C+F}`, q: 'Ricavare gli spot da titoli con cedola' },
  { n: 'Duration e prezzo', x: R`\frac{\Delta P}{P}\approx-\frac{D}{1+y}\Delta y`, q: 'Piccole variazioni di y' } ] }
],

esercizi: [
{ id: 'e-inter1', tema: 'tdf-inter', titolo: 'Consumo ottimo con utilità logaritmica', liv: 1,
  testo: R`Un agente ha dotazioni $y_0=100$ e $y_1=55$, utilità $U=\ln c_0+\beta\ln c_1$ con $\beta=0{,}6$. Può prestare e prendere a prestito al tasso $r=10\%$.

Trova $c_0^*$, $c_1^*$ e il risparmio. L'agente è creditore o debitore?`,
  ris: R`$c_0^*=93{,}75$, $c_1^*=61{,}875$, risparmio $6{,}25$: l'agente è creditore.`,
  metodi: [
  { n: 'Sostituzione del vincolo', fam: 'Sostituzione', q: 'Due sole variabili e vincolo lineare: è la via più rapida.', h: [
    R`Usa il vincolo per esprimere $c_1$ in funzione di $c_0$.`, R`Sostituisci nell'utilità: resta un problema in una sola variabile.`, R`Deriva e poni uguale a zero: ottieni un'equazione lineare in $c_0$.`],
    s: R`Dal vincolo: $c_1=55+1{,}1(100-c_0)=165-1{,}1c_0$.
$$\max_{c_0}\;\ln c_0+0{,}6\ln(165-1{,}1c_0)$$
Condizione del primo ordine:
$$\frac{1}{c_0}=\frac{0{,}66}{165-1{,}1c_0}\;\Rightarrow\;165-1{,}1c_0=0{,}66c_0\;\Rightarrow\;c_0=\frac{165}{1{,}76}=93{,}75$$
Quindi $c_1=165-103{,}125=61{,}875$ e $s=100-93{,}75=6{,}25$.` },
  { n: 'Lagrangiana', fam: 'Lagrangiana', q: 'Più variabili o più vincoli: il metodo si estende senza modifiche.', h: [
    R`Scrivi il vincolo in valore attuale e calcola $W$.`, R`Costruisci $\mathcal L$ con un solo moltiplicatore $\lambda$.`, R`Dalle due condizioni ricava $c_0$ e $c_1$ in funzione di $\lambda$ e sostituiscile nel vincolo.`],
    s: R`$W=100+\frac{55}{1{,}1}=150$.
$$\mathcal L=\ln c_0+0{,}6\ln c_1+\lambda\left(150-c_0-\frac{c_1}{1{,}1}\right)$$
$$\frac1{c_0}=\lambda,\qquad \frac{0{,}6}{c_1}=\frac{\lambda}{1{,}1}\;\Rightarrow\;c_0=\frac1\lambda,\;\frac{c_1}{1{,}1}=\frac{0{,}6}{\lambda}$$
Nel vincolo: $\frac{1{,}6}{\lambda}=150$, quindi $\frac1\lambda=93{,}75=c_0$ e $c_1=0{,}66\cdot93{,}75=61{,}875$. In più $\lambda=0{,}01067$ è il valore marginale della ricchezza.` },
  { n: 'Eulero e vincolo', fam: 'Condizioni del primo ordine', q: "Quando conosci già l'equazione di Eulero: bastano due righe.", h: [
    R`Scrivi l'equazione di Eulero per $u=\ln c$.`, R`Ricava il rapporto $c_1/c_0$.`, R`Combinalo con il vincolo in valore attuale.`],
    s: R`Eulero: $\frac{1}{c_0}=0{,}6\cdot1{,}1\cdot\frac1{c_1}\Rightarrow c_1=0{,}66c_0$.

Vincolo: $c_0+\frac{0{,}66c_0}{1{,}1}=1{,}6c_0=150$, da cui $c_0=93{,}75$ e $c_1=61{,}875$. Poiché $\beta(1+r)=0{,}66<1$, il consumo è decrescente.` },
  { n: 'Tangenza nel grafico', fam: 'Metodo grafico', q: "Per l'intuizione e per la statica comparata.", h: [
    R`La pendenza della retta di bilancio è $-(1+r)$.`, R`Il saggio marginale di sostituzione è $\frac{u'(c_0)}{\beta u'(c_1)}=\frac{c_1}{\beta c_0}$.`, R`Imponi tangenza e cerca il punto sulla retta.`],
    s: R`Retta di bilancio: passa per la dotazione $(100,55)$ e taglia l'asse $c_0$ in $150$ e l'asse $c_1$ in $165$.

Tangenza: $\frac{c_1}{0{,}6c_0}=1{,}1$, cioè il raggio $c_1=0{,}66c_0$. Interseca la retta $c_1=165-1{,}1c_0$ in $c_0=93{,}75$.

Il punto è a **sinistra** della dotazione: l'agente presta $6{,}25$.` } ] },

{ id: 'e-inter2', tema: 'tdf-inter', titolo: 'Investimento reale e separazione di Fisher', liv: 2,
  testo: R`Un agente ha $y_0=100$ e $y_1=0$. Può investire $I$ in un progetto che rende $f(I)=20\sqrt I$ domani, e può prestare o prendere a prestito al tasso $r=25\%$. L'utilità è $U=\ln c_0+0{,}64\ln c_1$.

Trova l'investimento ottimo, il VAN, i consumi e la posizione sul mercato dei capitali.`,
  ris: R`$I^*=64$, $VAN=64$, $c_0^*=100$, $c_1^*=80$. L'agente prende a prestito $64$.`,
  metodi: [
  { n: 'Due stadi con separazione', fam: 'Separazione in stadi', q: 'Mercato dei capitali perfetto: è la strada più veloce.', h: [
    R`Ignora l'utilità: quale condizione determina $I^*$?`, R`Calcola il VAN e sommalo alla dotazione.`, R`Ora è un normale problema di consumo con ricchezza $W$ nota.`],
    s: R`**Stadio 1.** $f'(I)=\frac{10}{\sqrt I}=1{,}25\Rightarrow\sqrt I=8$, $I^*=64$, $f(64)=160$.
$$VAN=\frac{160}{1{,}25}-64=64$$
**Stadio 2.** $W=100+64=164$ e
$$c_0=\frac{164}{1{,}64}=100,\qquad c_1=0{,}64\cdot1{,}25\cdot100=80$$
**Mercato.** Uscite oggi $64+100=164$ contro $100$ disponibili: prende a prestito $64$. Domani incassa $160$, restituisce $80$ e consuma $80$.` },
  { n: 'Lagrangiana su tre variabili', fam: 'Lagrangiana', q: 'Quando devi dimostrare la separazione, non solo usarla.', h: [
    R`Le variabili di scelta sono $c_0$, $c_1$ e $I$, con un solo vincolo in valore attuale.`, R`Deriva rispetto a $I$: che cosa succede a $\lambda$?`, R`Le altre due condizioni danno l'equazione di Eulero.`],
    s: R`$$\mathcal L=\ln c_0+0{,}64\ln c_1+\lambda\left(100-I+\frac{20\sqrt I}{1{,}25}-c_0-\frac{c_1}{1{,}25}\right)$$
Rispetto a $I$: $\lambda\left(\frac{8}{\sqrt I}-1\right)=0$. Poiché $\lambda>0$, si ha $I=64$: le preferenze non compaiono.

Rispetto ai consumi: $c_0=\frac1\lambda$ e $\frac{c_1}{1{,}25}=\frac{0{,}64}{\lambda}$. Nel vincolo $\frac{1{,}64}{\lambda}=164$, da cui $c_0=100$ e $c_1=80$.` },
  { n: 'Grafico della frontiera produttiva', fam: 'Metodo grafico', q: 'Per spiegare la separazione in una domanda di teoria.', h: [
    R`Disegna la frontiera $c_1=20\sqrt{100-c_0}$.`, R`Trova il punto in cui la sua pendenza è $-(1+r)$.`, R`Da lì muoviti lungo la retta di mercato fino alla tangenza con la curva di indifferenza.`],
    s: R`La frontiera ha pendenza $-\frac{10}{\sqrt{I}}$. È uguale a $-1{,}25$ in $I=64$: punto di produzione $(36,160)$.

La retta di mercato per quel punto taglia l'asse $c_0$ in $36+\frac{160}{1{,}25}=164$. La tangenza con la curva di indifferenza è in $(100,80)$. Lo spostamento da $36$ a $100$ è il prestito di $64$.` } ] },

{ id: 'e-util1', tema: 'tdf-utilita', titolo: 'Equivalente certo e premio per il rischio', liv: 1,
  testo: R`Un agente con $u(w)=\sqrt w$ affronta una lotteria che lascia ricchezza finale $64$ o $144$ con uguale probabilità.

Calcola l'equivalente certo e il premio per il rischio.`,
  ris: R`$CE=100$ e $\pi=4$. L'approssimazione di Arrow e Pratt dà $\pi\approx3{,}85$.`,
  metodi: [
  { n: 'Definizione esatta', fam: 'Definizione diretta', q: 'Quando u si inverte facilmente: dà il valore esatto.', h: [
    R`Calcola prima l'utilità attesa, non l'utilità della media.`, R`Inverti $u$: quale ricchezza certa dà la stessa utilità?`, R`Il premio è la media meno l'equivalente certo.`],
    s: R`$$\mathbb E[u]=\tfrac12\cdot8+\tfrac12\cdot12=10\;\Rightarrow\;CE=10^2=100$$
$$\mathbb E[w]=104,\qquad \pi=104-100=4$$` },
  { n: 'Approssimazione di Arrow e Pratt', fam: 'Approssimazione', q: 'Rischi piccoli o u difficile da invertire. Qui serve come controllo.', h: [
    R`Calcola media e varianza della ricchezza.`, R`Ricava $A(w)=-u''/u'$ per $u=\sqrt w$.`, R`Applica $\pi\approx\frac12\sigma^2A(\bar w)$.`],
    s: R`$\bar w=104$ e $\sigma^2=40^2=1600$.
$$A(w)=\frac{1}{2w}\Rightarrow A(104)=\frac1{208},\qquad \pi\approx\frac12\cdot\frac{1600}{208}=3{,}85$$
È vicino al valore esatto $4$. La differenza nasce dai termini di ordine superiore al secondo.` },
  { n: 'Grafico della corda', fam: 'Metodo grafico', q: 'Per mostrare la disuguaglianza di Jensen.', h: [
    R`Unisci con una corda i punti $(64,8)$ e $(144,12)$.`, R`L'utilità attesa è l'altezza della corda in corrispondenza della media.`, R`Muoviti in orizzontale fino alla curva di $u$.`],
    s: R`In $w=104$ la corda è alta $10$, mentre la curva vale $\sqrt{104}=10{,}198$: la distanza verticale è la perdita di utilità.

Alla quota $10$ la curva passa per $w=100$: è l'equivalente certo. La distanza orizzontale $104-100=4$ è il premio.` } ] },

{ id: 'e-util2', tema: 'tdf-utilita', titolo: 'Quanto pagare per assicurarsi', liv: 2,
  testo: R`Un agente con $u(w)=\sqrt w$ ha ricchezza $100$ e può perdere $51$ con probabilità $25\%$.

Trova il premio massimo che è disposto a pagare per una copertura totale, il premio equo e il caricamento massimo che accetta.`,
  ris: R`Premio massimo $14{,}4375$, premio equo $12{,}75$, caricamento massimo $1{,}6875$.`,
  metodi: [
  { n: 'Indifferenza con e senza polizza', fam: 'Definizione diretta', q: 'Segue alla lettera la domanda.', h: [
    R`Con la polizza la ricchezza è certa e pari a $100-H$.`, R`Eguaglia $u(100-H)$ all'utilità attesa senza polizza.`, R`Il premio equo è la perdita attesa.`],
    s: R`$$\mathbb E[u]=0{,}75\cdot10+0{,}25\cdot7=9{,}25$$
$$\sqrt{100-H}=9{,}25\Rightarrow H=100-85{,}5625=14{,}4375$$
Premio equo: $0{,}25\cdot51=12{,}75$. Caricamento massimo: $14{,}4375-12{,}75=1{,}6875$.` },
  { n: 'Tramite il premio per il rischio', fam: 'Scomposizione', q: 'Per collegare assicurazione e avversione al rischio.', h: [
    R`Il premio massimo è premio equo più premio per il rischio $\pi$.`, R`Ti serve $CE$ per ottenere $\pi$.`],
    s: R`$\mathbb E[w]=100-12{,}75=87{,}25$ e $CE=9{,}25^2=85{,}5625$, quindi $\pi=1{,}6875$.
$$H=\underbrace{12{,}75}_{\text{equo}}+\underbrace{1{,}6875}_{\pi}=14{,}4375$$
Il premio per il rischio **è** il caricamento massimo accettabile.` } ] },

{ id: 'e-dom1', tema: 'tdf-dom', titolo: 'Confronto tra due lotterie discrete', liv: 2,
  testo: R`Lotteria $A$: paga $4$ o $6$ con probabilità $\frac12$ ciascuno. Lotteria $B$: paga $2$ con probabilità $\frac14$, $5$ con $\frac12$, $8$ con $\frac14$.

Esiste dominanza di primo ordine? E di secondo?`,
  ris: R`Nessuna dominanza di primo ordine. $A$ domina $B$ al secondo ordine.`,
  metodi: [
  { n: 'Funzioni di ripartizione e aree', fam: 'Funzione di ripartizione', q: 'Metodo generale: funziona sempre con distribuzioni discrete.', h: [
    R`Metti in ordine tutti i valori: $2,4,5,6,8$.`, R`Scrivi $F_A$ e $F_B$ su ogni intervallo e guarda il segno di $F_B-F_A$.`, R`Per il secondo ordine accumula le aree: differenza per lunghezza dell'intervallo.`],
    s: R`$F_B-F_A$ sugli intervalli:

- $[2,4)$: $0{,}25-0=+0{,}25$
- $[4,5)$: $0{,}25-0{,}5=-0{,}25$
- $[5,6)$: $0{,}75-0{,}5=+0{,}25$
- $[6,8)$: $0{,}75-1=-0{,}25$

Il segno cambia, quindi **nessuna FSD**.

Aree cumulate: $S(4)=0{,}5$, $S(5)=0{,}25$, $S(6)=0{,}5$, $S(8)=0$. Sempre $\ge0$: **$A$ domina $B$ al secondo ordine**.` },
  { n: 'Integrale dei quantili', fam: 'Quantili', q: 'Comodo quando le probabilità sono semplici e i valori no.', h: [
    R`FSD equivale a $Q_A(p)\ge Q_B(p)$ per ogni $p$.`, R`SSD equivale a $\int_0^pQ_A\ge\int_0^pQ_B$ per ogni $p$.`, R`Basta controllare i punti $p=\frac14,\frac12,\frac34,1$.`],
    s: R`Quantili nei quattro intervalli di ampiezza $\frac14$: $A=(4,4,6,6)$, $B=(2,5,5,8)$. $A$ è maggiore nel primo ma minore nel secondo: nessuna FSD.

Somme cumulate moltiplicate per $\frac14$:

- $A$: $1;\;2;\;3{,}5;\;5$
- $B$: $0{,}5;\;1{,}75;\;3;\;5$

$A\ge B$ ovunque: SSD.` },
  { n: 'Mean preserving spread', fam: 'Scomposizione', q: 'Solo se le medie coincidono. Dà una dimostrazione costruttiva.', h: [
    R`Verifica che $\mathbb E[A]=\mathbb E[B]$.`, R`Cerca un disturbo che trasformi $4$ in una lotteria su $\{2,5,8\}$ con media $4$.`, R`Per simmetria usa lo schema speculare partendo da $6$.`],
    s: R`$\mathbb E[A]=5=\mathbb E[B]$. Dal valore $4$ passa a $2,5,8$ con probabilità $\frac5{12},\frac12,\frac1{12}$: la media è $\frac{10+30+8}{12}=4$. Dal valore $6$ usa $\frac1{12},\frac12,\frac5{12}$: media $6$.

Probabilità risultanti: $P(2)=\frac12\left(\frac5{12}+\frac1{12}\right)=\frac14$, $P(5)=\frac12$, $P(8)=\frac14$. È proprio $B$.

$B$ è $A$ più un disturbo a media condizionata nulla, quindi $A$ domina al secondo ordine. Con medie uguali e distribuzioni diverse l'FSD è impossibile.` } ] },

{ id: 'e-dom2', tema: 'tdf-dom', titolo: 'Tre fondi con rendimenti normali', liv: 1,
  testo: R`Tre fondi hanno rendimenti normali: $X\sim N(8\%,10\%)$, $Y\sim N(6\%,10\%)$, $Z\sim N(8\%,15\%)$, dove il secondo parametro è la deviazione standard.

Individua tutte le relazioni di dominanza di primo e secondo ordine.`,
  ris: R`$X$ domina $Y$ al primo ordine (quindi anche al secondo). $X$ domina $Z$ al secondo. $Y$ e $Z$ non sono confrontabili.`,
  metodi: [
  { n: 'Criterio media-varianza', fam: 'Definizione diretta', q: 'Valido perché i rendimenti sono normali.', h: [
    R`Per l'FSD tra normali serve la stessa deviazione standard.`, R`Per l'SSD serve media non minore e deviazione non maggiore.`],
    s: R`- $X$ e $Y$: stessa $\sigma$, $\mu_X>\mu_Y$. FSD, quindi anche SSD.
- $X$ e $Z$: stessa $\mu$, $\sigma_X<\sigma_Z$. Solo SSD.
- $Y$ e $Z$: $Y$ ha media minore e rischio minore. Nessuna dominanza.` },
  { n: 'Punti di incrocio delle ripartizioni', fam: 'Funzione di ripartizione', q: "Per giustificare il criterio partendo dalla definizione.", h: [
    R`$F(x)=\Phi\left(\frac{x-\mu}{\sigma}\right)$: confronta gli argomenti di $\Phi$.`, R`Trova dove i due argomenti sono uguali.`, R`Per l'SSD la distribuzione dominante deve stare sotto prima dell'incrocio e avere media non minore.`],
    s: R`- $X,Y$: $\frac{x-8}{10}<\frac{x-6}{10}$ per ogni $x$. Nessun incrocio: FSD.
- $X,Z$: $\frac{x-8}{10}=\frac{x-8}{15}$ solo in $x=8$. Prima di $8$ è $F_X<F_Z$ e le medie coincidono: SSD.
- $Y,Z$: $\frac{x-6}{10}=\frac{x-8}{15}$ in $x=2$. Prima di $2$ è $F_Y<F_Z$, quindi $Z$ non può dominare. Ma $\mu_Y<\mu_Z$, quindi nemmeno $Y$ può dominare.` } ] },

{ id: 'e-port1', tema: 'tdf-port', titolo: 'Un titolo rischioso e uno privo di rischio', liv: 1,
  testo: R`Il tasso privo di rischio è $2\%$. Il titolo rischioso ha rendimento atteso $8\%$ e deviazione standard $20\%$. L'investitore massimizza $U=\mathbb E[R_p]-\frac a2\sigma_p^2$ con $a=3$.

Trova la quota ottima, rendimento e rischio del portafoglio e l'equivalente certo.`,
  ris: R`$\alpha^*=50\%$, $\mathbb E[R_p]=5\%$, $\sigma_p=10\%$, equivalente certo $3{,}5\%$.`,
  metodi: [
  { n: 'Derivata rispetto alla quota', fam: 'Condizioni del primo ordine', q: 'Una sola variabile: diretto.', h: [
    R`Scrivi $\mathbb E[R_p]$ e $\sigma_p^2$ in funzione di $\alpha$.`, R`Deriva $U$ e risolvi.`],
    s: R`$$U(\alpha)=0{,}02+0{,}06\alpha-\tfrac32\cdot0{,}04\alpha^2$$
$$0{,}06-0{,}12\alpha=0\Rightarrow\alpha^*=0{,}5$$
$\mathbb E[R_p]=5\%$, $\sigma_p=0{,}5\cdot20\%=10\%$, $U=0{,}05-1{,}5\cdot0{,}01=3{,}5\%$.` },
  { n: 'Tangenza sulla CAL', fam: 'Metodo grafico', q: 'Ragiona nel piano rischio-rendimento; utile con più investitori.', h: [
    R`La pendenza della CAL è l'indice di Sharpe.`, R`La curva di indifferenza ha pendenza $a\,\sigma_p$.`, R`Eguaglia le pendenze: trovi $\sigma_p$, poi $\alpha=\sigma_p/\sigma$.`],
    s: R`$S=\frac{0{,}06}{0{,}20}=0{,}3$. Tangenza: $3\sigma_p=0{,}3\Rightarrow\sigma_p=10\%$ e $\alpha=\frac{10\%}{20\%}=0{,}5$.

L'equivalente certo è l'intercetta della curva di indifferenza:
$$r_f+\frac{S^2}{2a}=0{,}02+\frac{0{,}09}{6}=3{,}5\%$$` } ] },

{ id: 'e-port2', tema: 'tdf-port', titolo: 'Portafoglio di minima varianza', liv: 2,
  testo: R`Due titoli: $\mu_1=6\%$, $\sigma_1=20\%$; $\mu_2=10\%$, $\sigma_2=30\%$; correlazione $\rho=0{,}25$.

Trova i pesi del portafoglio di minima varianza, il suo rendimento e la sua deviazione standard.`,
  ris: R`$w_1=75\%$, $w_2=25\%$, $\mu=7\%$, $\sigma=18{,}37\%$.`,
  metodi: [
  { n: 'Sostituzione e derivata', fam: 'Sostituzione', q: 'Con due titoli.', h: [
    R`Calcola la covarianza $\sigma_{12}=\rho\sigma_1\sigma_2$.`, R`Poni $w_2=1-w_1$ e deriva la varianza.`],
    s: R`$\sigma_{12}=0{,}25\cdot0{,}2\cdot0{,}3=0{,}015$.
$$\sigma_p^2=0{,}04w^2+0{,}09(1-w)^2+0{,}03w(1-w)$$
$$0{,}08w-0{,}18(1-w)+0{,}03(1-2w)=0\Rightarrow0{,}20w=0{,}15\Rightarrow w=0{,}75$$
$\sigma_p^2=0{,}0225+0{,}005625+0{,}005625=0{,}03375$, quindi $\sigma_p=18{,}37\%$. $\mu_p=0{,}75\cdot6+0{,}25\cdot10=7\%$.` },
  { n: 'Lagrangiana in forma matriciale', fam: 'Lagrangiana', q: 'Con tre o più titoli.', h: [
    R`Dalla condizione del primo ordine: $\Sigma w=\lambda\mathbf 1$.`, R`Inverti la matrice $2\times2$.`, R`Normalizza i pesi perché sommino a 1.`],
    s: R`$$\Sigma=\begin{pmatrix}0{,}04&0{,}015\\0{,}015&0{,}09\end{pmatrix},\quad \det=0{,}003375$$
$$\Sigma^{-1}\mathbf 1=\frac{1}{0{,}003375}\begin{pmatrix}0{,}075\\0{,}025\end{pmatrix}$$
Normalizzando: $w=(0{,}75;\,0{,}25)$. La varianza è $\frac{1}{\mathbf 1'\Sigma^{-1}\mathbf 1}=\frac{0{,}003375}{0{,}1}=0{,}03375$.` },
  { n: 'Covarianze uguali', fam: 'Condizioni di equilibrio marginale', q: 'Elegante, e ottimo come verifica.', h: [
    R`Se $\mathrm{Cov}(R_1,R_p)>\mathrm{Cov}(R_2,R_p)$, conviene spostare peso sul titolo 2.`, R`All'ottimo le due covarianze sono uguali.`],
    s: R`$$0{,}04w+0{,}015(1-w)=0{,}015w+0{,}09(1-w)$$
$$0{,}025w=0{,}075(1-w)\Rightarrow w=0{,}75$$
La covarianza comune è $0{,}03+0{,}00375=0{,}03375$, che coincide con $\sigma_p^2$.` } ] },

{ id: 'e-port3', tema: 'tdf-port', titolo: 'Portafoglio di tangenza', liv: 3,
  testo: R`Due titoli: $\mu_1=6\%$, $\sigma_1=20\%$; $\mu_2=10\%$, $\sigma_2=30\%$; $\sigma_{12}=0{,}015$. Il tasso privo di rischio è $2\%$.

Trova il portafoglio di tangenza, il suo rendimento atteso, il rischio e l'indice di Sharpe.`,
  ris: R`$w_T=(48\%;\,52\%)$, $\mathbb E[R_T]=8{,}08\%$, $\sigma_T=20{,}26\%$, $S\approx0{,}300$.`,
  metodi: [
  { n: 'Sistema lineare', fam: 'Sistema lineare', q: 'Standard: con N titoli risolvi un solo sistema.', h: [
    R`Risolvi $\Sigma z=\mu-r_f\mathbf 1$.`, R`Gli eccessi di rendimento sono $4\%$ e $8\%$.`, R`Dividi $z$ per la somma dei suoi elementi.`],
    s: R`$$z=\frac{1}{0{,}003375}\begin{pmatrix}0{,}09\cdot0{,}04-0{,}015\cdot0{,}08\\0{,}04\cdot0{,}08-0{,}015\cdot0{,}04\end{pmatrix}=\frac{1}{0{,}003375}\begin{pmatrix}0{,}0024\\0{,}0026\end{pmatrix}$$
Normalizzando: $w=\left(\frac{0{,}0024}{0{,}005};\frac{0{,}0026}{0{,}005}\right)=(0{,}48;\,0{,}52)$.

$\mathbb E[R_T]=0{,}48\cdot6+0{,}52\cdot10=8{,}08\%$; $\sigma_T^2=0{,}04104$, $\sigma_T=20{,}26\%$; $S=\frac{0{,}0608}{0{,}2026}=0{,}300$.` },
  { n: 'Rapporti premio/covarianza uguali', fam: 'Condizioni di equilibrio marginale', q: 'Rapido con due titoli e anticipa il CAPM.', h: [
    R`Nel portafoglio di tangenza $\frac{\mu_i-r_f}{\mathrm{Cov}(R_i,R_T)}$ è uguale per tutti i titoli.`, R`L'eccesso del titolo 2 è il doppio: cosa implica per le covarianze?`],
    s: R`$\mathrm{Cov}(R_2,R_T)=2\,\mathrm{Cov}(R_1,R_T)$:
$$0{,}015w+0{,}09(1-w)=2\,[0{,}04w+0{,}015(1-w)]$$
$$0{,}09-0{,}075w=0{,}03+0{,}05w\Rightarrow w=\frac{0{,}06}{0{,}125}=0{,}48$$
Le covarianze sono $0{,}027$ e $0{,}054$: il rapporto è $1{,}481$ in entrambi i casi.` },
  { n: "Massimo dell'indice di Sharpe", fam: 'Condizioni del primo ordine', q: 'Quando devi ricavare il risultato da zero.', h: [
    R`Scrivi $S(w)=\frac{0{,}08-0{,}04w}{\sigma_p(w)}$.`, R`Conviene massimizzare $S^2$ o $\ln S$ per evitare la radice.`, R`La condizione è $\frac{N'}{N}=\frac{V'}{2V}$, con $N$ numeratore e $V$ varianza.`],
    s: R`$N=0{,}08-0{,}04w$ e $V=0{,}10w^2-0{,}15w+0{,}09$.
$$2VN'=NV'$$
$$-0{,}08(0{,}10w^2-0{,}15w+0{,}09)=(0{,}08-0{,}04w)(0{,}20w-0{,}15)$$
I termini in $w^2$ si annullano:
$$0{,}012w-0{,}0072=0{,}022w-0{,}012\Rightarrow w=\frac{0{,}0048}{0{,}010}=0{,}48$$` } ] },

{ id: 'e-port4', tema: 'tdf-port', titolo: 'Portafoglio con utilità logaritmica', liv: 3,
  testo: R`Un investitore con $u=\ln W$ e ricchezza $100$ può investire a tasso $r_f=0$ oppure in un titolo che rende $+50\%$ o $-40\%$ con uguale probabilità.

Trova la quota ottima nel titolo rischioso e la ricchezza finale nei due stati.`,
  ris: R`Quota ottima $25\%$; ricchezza finale $112{,}5$ nello stato buono e $90$ in quello cattivo.`,
  metodi: [
  { n: 'Condizione del primo ordine', fam: 'Condizioni del primo ordine', q: 'Pochi stati e un solo titolo rischioso.', h: [
    R`Ricchezza finale: $100(1+0{,}5\alpha)$ e $100(1-0{,}4\alpha)$.`, R`Deriva l'utilità attesa rispetto a $\alpha$.`, R`Moltiplica in croce: l'equazione è lineare.`],
    s: R`$$\frac{0{,}5}{1+0{,}5\alpha}=\frac{0{,}4}{1-0{,}4\alpha}$$
$$0{,}5-0{,}2\alpha=0{,}4+0{,}2\alpha\Rightarrow\alpha=0{,}25$$
Ricchezza finale: $100\cdot1{,}125=112{,}5$ e $100\cdot0{,}9=90$.` },
  { n: 'Prezzi di stato', fam: 'Prezzi di stato', q: 'Mercato completo: scegli direttamente la ricchezza in ogni stato.', h: [
    R`Trova $q_u,q_d$ dai due titoli.`, R`Con utilità log la spesa per ogni stato è $q_sW_s=p_sW_0$.`, R`Dalla ricchezza nei due stati risali alla quota.`],
    s: R`$q_u+q_d=1$ e $1{,}5q_u+0{,}6q_d=1$ danno $q_u=\frac49$, $q_d=\frac59$.
$$W_u=\frac{0{,}5\cdot100}{4/9}=112{,}5,\qquad W_d=\frac{0{,}5\cdot100}{5/9}=90$$
Quota: $\frac{112{,}5-90}{100(0{,}5+0{,}4)}=0{,}25$.` },
  { n: 'Approssimazione di Merton', fam: 'Approssimazione', q: 'Solo per controllare ordine di grandezza e segno.', h: [
    R`Con CRRA: $\alpha\approx\frac{\mu-r_f}{\gamma\sigma^2}$. Quanto vale $\gamma$ per il log?`],
    s: R`$\mu=5\%$, $\sigma=45\%$, $\gamma=1$: $\alpha\approx\frac{0{,}05}{0{,}2025}=0{,}247$. Vicino al valore esatto $0{,}25$.` } ] },

{ id: 'e-capm1', tema: 'tdf-capm', titolo: 'Prezzo di equilibrio di un payoff', liv: 2,
  testo: R`$r_f=3\%$, $\mathbb E[R_M]=9\%$, $\sigma_M=20\%$. Un titolo pagherà tra un anno un importo $X$ con $\mathbb E[X]=108$ e $\mathrm{Cov}(X,R_M)=6$. Oggi quota $100$.

Trova il prezzo di equilibrio. Il titolo è sopravvalutato o sottovalutato?`,
  ris: R`Prezzo di equilibrio $96{,}12$. A $100$ il titolo è sopravvalutato, con $\alpha=-4\%$.`,
  metodi: [
  { n: 'Equivalente certo', fam: 'Equivalente certo', q: 'È data la covarianza del payoff: nessuna circolarità.', h: [
    R`Calcola il prezzo del rischio $\lambda=\frac{\mathbb E[R_M]-r_f}{\sigma_M^2}$.`, R`Togli dal payoff atteso la correzione $\lambda\,\mathrm{Cov}(X,R_M)$.`, R`Sconta al tasso privo di rischio.`],
    s: R`$\lambda=\frac{0{,}06}{0{,}04}=1{,}5$
$$P=\frac{108-1{,}5\cdot6}{1{,}03}=\frac{99}{1{,}03}=96{,}12$$` },
  { n: 'SML con prezzo incognito', fam: 'Rendimento richiesto', q: 'Se preferisci ragionare sui rendimenti.', h: [
    R`Beta e rendimento atteso dipendono entrambi da $P$.`, R`$\beta=\frac{6/P}{0{,}04}=\frac{150}{P}$.`, R`Scrivi la SML e moltiplica tutto per $P$.`],
    s: R`$$\frac{108}{P}=1{,}03+0{,}06\cdot\frac{150}{P}\Rightarrow108=1{,}03P+9\Rightarrow P=96{,}12$$
A quel prezzo $\beta=1{,}561$ e $\mathbb E[R]=12{,}36\%$, coerente con la SML.` },
  { n: 'Alfa al prezzo corrente', fam: 'Rendimento richiesto', q: 'Se chiedono solo il giudizio, non il prezzo.', h: [
    R`Al prezzo $100$ calcola rendimento atteso e beta.`, R`Confronta con il rendimento richiesto dalla SML.`],
    s: R`$\mathbb E[R]=8\%$, $\beta=\frac{0{,}06}{0{,}04}=1{,}5$, rendimento richiesto $3+1{,}5\cdot6=12\%$.
$$\alpha=8\%-12\%=-4\%$$
Il titolo è sotto la SML: è sopravvalutato. Attenzione: scontare $108$ al $12\%$ darebbe $96{,}43$, che non è il prezzo di equilibrio, perché il beta cambia con il prezzo.` } ] },

{ id: 'e-capm2', tema: 'tdf-capm', titolo: 'Rischio sistematico e specifico di un portafoglio', liv: 2,
  testo: R`$r_f=2\%$, $\mathbb E[R_M]=8\%$, $\sigma_M=15\%$. Titolo 1: $\beta_1=0{,}8$, rischio specifico $20\%$. Titolo 2: $\beta_2=1{,}4$, rischio specifico $30\%$. I residui non sono correlati.

Per un portafoglio $50/50$ trova beta, rendimento atteso, deviazione standard e quota di varianza sistematica.`,
  ris: R`$\beta_p=1{,}1$, $\mathbb E[R_p]=8{,}6\%$, $\sigma_p=24{,}44\%$, quota sistematica $45{,}6\%$.`,
  metodi: [
  { n: 'Aggregazione per fattore', fam: 'Scomposizione', q: 'Residui non correlati: è la via breve, anche con molti titoli.', h: [
    R`Il beta del portafoglio è la media ponderata.`, R`Varianza sistematica: $\beta_p^2\sigma_M^2$.`, R`Varianza specifica: somma di $w_i^2\sigma_{\varepsilon_i}^2$.`],
    s: R`$\beta_p=1{,}1$ e $\mathbb E[R_p]=2+1{,}1\cdot6=8{,}6\%$.

- Sistematica: $1{,}21\cdot0{,}0225=0{,}027225$
- Specifica: $0{,}25\cdot0{,}04+0{,}25\cdot0{,}09=0{,}0325$

Totale $0{,}059725$, $\sigma_p=24{,}44\%$. Quota sistematica $\frac{0{,}027225}{0{,}059725}=45{,}6\%$.` },
  { n: 'Matrice delle covarianze', fam: 'Definizione diretta', q: 'Quando servono anche varianze e covarianze dei singoli titoli.', h: [
    R`$\sigma_i^2=\beta_i^2\sigma_M^2+\sigma_{\varepsilon_i}^2$.`, R`$\sigma_{12}=\beta_1\beta_2\sigma_M^2$, perché i residui non sono correlati.`, R`Applica la formula della varianza a due titoli.`],
    s: R`$\sigma_1^2=0{,}0144+0{,}04=0{,}0544$; $\sigma_2^2=0{,}0441+0{,}09=0{,}1341$; $\sigma_{12}=0{,}0252$.
$$\sigma_p^2=0{,}25\cdot0{,}0544+0{,}25\cdot0{,}1341+0{,}5\cdot0{,}0252=0{,}059725$$
I rendimenti attesi sono $6{,}8\%$ e $10{,}4\%$: la media è $8{,}6\%$.` } ] },

{ id: 'e-arb1', tema: 'tdf-arb', titolo: 'Prezzo di una call in un periodo', liv: 1,
  testo: R`Un'azione quota $50$ e tra un anno varrà $60$ o $45$. Il tasso privo di rischio è $5\%$.

Trova il prezzo di una call europea con prezzo di esercizio $54$.`,
  ris: R`$V_0=\frac{20}{7}\approx2{,}857$.`,
  metodi: [
  { n: 'Portafoglio di replica', fam: 'Replica', q: 'Quando chiedono anche la strategia di copertura.', h: [
    R`Calcola i payoff della call nei due stati.`, R`Trova $\Delta$ come rapporto tra le differenze.`, R`Trova il debito che pareggia lo stato basso e attualizzalo.`],
    s: R`Payoff: $6$ e $0$.
$$\Delta=\frac{6-0}{60-45}=0{,}4,\qquad B=\frac{0-0{,}4\cdot45}{1{,}05}=-17{,}143$$
$$V_0=0{,}4\cdot50-17{,}143=2{,}857$$` },
  { n: 'Prezzi di stato', fam: 'Prezzi di stato', q: 'Se devi prezzare più titoli sugli stessi stati.', h: [
    R`Due equazioni: titolo privo di rischio e azione.`, R`$q_u+q_d=\frac{1}{1{,}05}$ e $60q_u+45q_d=50$.`],
    s: R`Dalla prima $45(q_u+q_d)=42{,}857$. Sottraendo: $15q_u=7{,}143$, quindi $q_u=\frac{10}{21}=0{,}4762$ e $q_d=0{,}4762$.
$$V_0=6\cdot0{,}4762=2{,}857$$` },
  { n: 'Probabilità neutrali al rischio', fam: 'Probabilità neutrali al rischio', q: 'Il più rapido, soprattutto con più periodi.', h: [
    R`Con quale probabilità l'azione rende in media il $5\%$?`, R`Valore atteso del payoff, scontato al tasso privo di rischio.`],
    s: R`$$p^Q=\frac{1{,}05\cdot50-45}{60-45}=\frac{7{,}5}{15}=0{,}5$$
$$V_0=\frac{0{,}5\cdot6}{1{,}05}=2{,}857$$` } ] },

{ id: 'e-arb2', tema: 'tdf-arb', titolo: 'Costruire un arbitraggio', liv: 2,
  testo: R`Due stati. Il titolo $A$ paga $(1,1)$ e costa $0{,}90$. Il titolo $B$ paga $(2,0)$ e costa $1{,}00$. Il titolo $C$ paga $(1,3)$ e costa $1{,}60$.

C'è un arbitraggio? Se sì, costruisci la strategia.`,
  ris: R`Sì: il prezzo corretto di $C$ è $1{,}70$. Compra $C$ e $1$ unità di $B$, vendi $3$ unità di $A$: incassi $0{,}10$ oggi e zero domani.`,
  metodi: [
  { n: 'Prezzi di stato', fam: 'Prezzi di stato', q: 'Per individuare in fretta il titolo fuori prezzo.', h: [
    R`Dal titolo $B$ ricavi subito $q_1$.`, R`Dal titolo $A$ ricavi $q_2$.`, R`Applica i prezzi di stato al payoff di $C$.`],
    s: R`$2q_1=1\Rightarrow q_1=0{,}5$; $q_1+q_2=0{,}9\Rightarrow q_2=0{,}4$.
$$P_C=0{,}5\cdot1+0{,}4\cdot3=1{,}70>1{,}60$$
$C$ è sottovalutato rispetto ad $A$ e $B$: va comprato, vendendo la sua replica.` },
  { n: 'Portafoglio di replica', fam: 'Replica', q: 'Serve per scrivere la strategia.', h: [
    R`Cerca $a,b$ tali che $aA+bB$ paghi $(1,3)$.`, R`Lo stato 2 dà subito $a$.`, R`Confronta il costo della replica con il prezzo di $C$.`],
    s: R`Stato 2: $a=3$. Stato 1: $3+2b=1\Rightarrow b=-1$. Costo: $3\cdot0{,}9-1=1{,}70$.

Strategia: compra $C$ ($-1{,}60$), vendi $3A$ ($+2{,}70$), compra $1B$ ($-1{,}00$). Oggi: $+0{,}10$.

Domani stato 1: $1-3+2=0$; stato 2: $3-3+0=0$.` } ] },

{ id: 'e-lucas1', tema: 'tdf-lucas', titolo: 'Due periodi e due stati', liv: 2,
  testo: R`Agente rappresentativo con $u=\ln c$ e $\beta=0{,}96$. Il consumo oggi è $100$; domani sarà $125$ o $80$ con uguale probabilità.

Trova il rendimento privo di rischio, il prezzo del diritto sul consumo di domani e il premio per il rischio.`,
  ris: R`$R_f=1{,}0163$, prezzo $96$, $\mathbb E[R]=1{,}0677$, premio $5{,}14\%$.`,
  metodi: [
  { n: 'Valore atteso con il SDF', fam: 'Fattore stocastico di sconto', q: 'È il metodo di riferimento: $p=\\mathbb E[mX]$.', h: [
    R`$m_s=\beta\frac{c_0}{c_s}$ con utilità log.`, R`$\frac1{R_f}=\mathbb E[m]$.`, R`Il prezzo è $\mathbb E[m\,c_1]$: nota che $m_sc_s$ è costante.`],
    s: R`$m_u=0{,}96\cdot\frac{100}{125}=0{,}768$; $m_d=0{,}96\cdot\frac{100}{80}=1{,}2$.
$$\mathbb E[m]=0{,}984\Rightarrow R_f=1{,}0163$$
$$p=\tfrac12(0{,}768\cdot125+1{,}2\cdot80)=96$$
$$\mathbb E[R]=\frac{102{,}5}{96}=1{,}0677,\qquad \mathbb E[R]-R_f=5{,}14\%$$` },
  { n: 'Prezzi di stato', fam: 'Prezzi di stato', q: 'Se devi prezzare molti titoli, anche derivati.', h: [
    R`$q_s=p_s\,m_s$.`, R`La somma dei prezzi di stato dà il prezzo dello zero coupon.`],
    s: R`$q_u=0{,}384$, $q_d=0{,}6$, somma $0{,}984$.
$$p=0{,}384\cdot125+0{,}6\cdot80=48+48=96$$
Lo stato cattivo costa di più a parità di probabilità: lì il consumo vale di più.` },
  { n: 'Scomposizione con la covarianza', fam: 'Scomposizione', q: 'Quando chiedono di spiegare il premio per il rischio.', h: [
    R`$p=\frac{\mathbb E[X]}{R_f}+\mathrm{Cov}(m,X)$.`, R`La covarianza è negativa: perché?`, R`Premio: $-R_f\,\mathrm{Cov}(m,R)$.`],
    s: R`$\mathrm{Cov}(m,c_1)=\tfrac12\left[(-0{,}216)(22{,}5)+(0{,}216)(-22{,}5)\right]=-4{,}86$.
$$p=0{,}984\cdot102{,}5-4{,}86=100{,}86-4{,}86=96$$
Premio: $1{,}0163\cdot\frac{4{,}86}{96}=5{,}14\%$. Il titolo paga poco proprio quando il consumo è scarso, quindi vale meno.` } ] },

{ id: 'e-lucas2', tema: 'tdf-lucas', titolo: 'Albero di Lucas con utilità CRRA', liv: 3,
  testo: R`I dividendi crescono secondo $d_{t+1}=G\,d_t$, con $G$ i.i.d. pari a $1{,}10$ o $0{,}95$ con uguale probabilità. $\beta=0{,}95$, $\gamma=2$, dividendo corrente $d_t=10$.

Trova il prezzo dell'albero, il rendimento privo di rischio e il rendimento atteso. Quanto varrebbe il prezzo con utilità logaritmica?`,
  ris: R`$p/d=\frac{41}{3}=13{,}67$, $p=136{,}67$, $R_f=1{,}0883$, $\mathbb E[R]=1{,}10$. Con utilità log $p=190$.`,
  metodi: [
  { n: 'Congettura e verifica', fam: 'Congettura e verifica', q: 'Il più rapido quando la crescita è i.i.d.', h: [
    R`Congettura $p_t=k\,d_t$ con $k$ costante.`, R`Sostituisci nell'equazione di prezzo e semplifica $d_t$.`, R`Ottieni $k=K(1+k)$ con $K=\beta\mathbb E[G^{1-\gamma}]$.`],
    s: R`$$k=\beta\,\mathbb E[G^{-\gamma}\cdot G(k+1)]=K(1+k)\Rightarrow k=\frac{K}{1-K}$$
$$K=0{,}95\cdot\tfrac12\left(\frac1{1{,}10}+\frac1{0{,}95}\right)=\frac{41}{44}=0{,}9318$$
$k=\frac{41}{3}=13{,}67$ e $p=136{,}67$.
$$R_f=\frac{1}{0{,}475\left(\frac1{1{,}21}+\frac1{0{,}9025}\right)}=\frac{1}{0{,}91888}=1{,}0883$$
$$\mathbb E[R]=\frac{\mathbb E[G]}{K}=\frac{1{,}025}{0{,}9318}=1{,}10$$
Con $\gamma=1$: $K=\beta$, $k=19$, $p=190$.` },
  { n: 'Iterazione in avanti', fam: 'Iterazione in avanti', q: 'Per mostrare che il prezzo è la somma dei dividendi scontati.', h: [
    R`Parti da $p_t=\mathbb E_t\sum_j\beta^j\left(\frac{d_{t+j}}{d_t}\right)^{-\gamma}d_{t+j}$.`, R`$\frac{d_{t+j}}{d_t}$ è un prodotto di $G$ indipendenti.`, R`Riconosci una serie geometrica di ragione $K$.`],
    s: R`$$p_t=d_t\sum_{j\ge1}\beta^j\,\mathbb E\left[\left(\tfrac{d_{t+j}}{d_t}\right)^{1-\gamma}\right]=d_t\sum_{j\ge1}\left(\beta\,\mathbb E[G^{1-\gamma}]\right)^j=d_t\frac{K}{1-K}$$
Per l'indipendenza l'attesa del prodotto è il prodotto delle attese. La serie converge perché $K=0{,}9318<1$, e la trasversalità esclude le bolle. Quindi $p=10\cdot\frac{41}{3}=136{,}67$.` } ] },

{ id: 'e-term1', tema: 'tdf-term', titolo: 'Spot, forward e prezzo di un titolo con cedola', liv: 1,
  testo: R`I tassi spot sono $r_1=4\%$, $r_2=5\%$, $r_3=6\%$.

Trova i tassi forward $f_{1,2}$ e $f_{2,3}$ e il prezzo di un titolo triennale con valore nominale $100$ e cedola annua del $5\%$.`,
  ris: R`$f_{1,2}=6{,}01\%$, $f_{2,3}=8{,}03\%$, prezzo $97{,}50$.`,
  metodi: [
  { n: 'Sconto ai tassi spot', fam: 'Attualizzazione', q: 'Il più diretto se gli spot sono noti.', h: [
    R`Ogni flusso si sconta al tasso della propria scadenza.`, R`Per i forward usa il rapporto tra montanti.`],
    s: R`$$P=\frac{5}{1{,}04}+\frac{5}{1{,}05^2}+\frac{105}{1{,}06^3}=4{,}808+4{,}535+88{,}160=97{,}50$$
$$f_{1,2}=\frac{1{,}05^2}{1{,}04}-1=6{,}01\%,\qquad f_{2,3}=\frac{1{,}06^3}{1{,}05^2}-1=8{,}03\%$$` },
  { n: 'Sconto a ritroso con i forward', fam: 'Attualizzazione', q: 'Se ti danno i forward, o per capire come evolve il valore.', h: [
    R`Parti dalla scadenza: valore in $t=2$ di $105$ al tasso $f_{2,3}$.`, R`Aggiungi la cedola e scendi di un periodo alla volta.`],
    s: R`- In $t=2$: $\frac{105}{1{,}08029}=97{,}196$, più la cedola: $102{,}196$
- In $t=1$: $\frac{102{,}196}{1{,}06010}=96{,}403$, più la cedola: $101{,}403$
- In $t=0$: $\frac{101{,}403}{1{,}04}=97{,}50$` },
  { n: 'Replica con zero coupon', fam: 'Replica', q: "Per giustificare il prezzo con l'assenza di arbitraggio.", h: [
    R`Il titolo equivale a un portafoglio di tre zero coupon.`, R`Calcola i prezzi $d_1,d_2,d_3$ degli zero coupon con nominale 1.`],
    s: R`$d_1=0{,}96154$, $d_2=0{,}90703$, $d_3=0{,}83962$.

Il titolo equivale a $5$ zero a un anno, $5$ a due anni e $105$ a tre anni:
$$P=5(0{,}96154+0{,}90703)+105\cdot0{,}83962=97{,}50$$
A un prezzo diverso compreresti il lato economico e venderesti l'altro.` } ] },

{ id: 'e-term2', tema: 'tdf-term', titolo: 'Ricavare la curva dai titoli con cedola', liv: 2,
  testo: R`Il titolo $A$ scade tra un anno, paga una cedola del $4\%$ e quota $101$. Il titolo $B$ scade tra due anni, paga una cedola annua del $5\%$ e quota $102$. I valori nominali sono $100$.

Trova i tassi spot $r_1$ e $r_2$ e il forward $f_{1,2}$.`,
  ris: R`$r_1=2{,}97\%$, $r_2=3{,}96\%$, $f_{1,2}=4{,}97\%$.`,
  metodi: [
  { n: 'Bootstrap', fam: 'Procedura ricorsiva', q: 'Una scadenza alla volta, dalla più breve.', h: [
    R`Il titolo $A$ ha un solo flusso: ricava $d_1$.`, R`Togli dal prezzo di $B$ il valore della prima cedola.`, R`Quello che resta è il valore di $105$ a due anni.`],
    s: R`$d_1=\frac{101}{104}=0{,}97115\Rightarrow r_1=2{,}97\%$.
$$d_2=\frac{102-5\cdot0{,}97115}{105}=0{,}92518\Rightarrow r_2=0{,}92518^{-1/2}-1=3{,}96\%$$
$$f_{1,2}=\frac{0{,}97115}{0{,}92518}-1=4{,}97\%$$` },
  { n: 'Sistema lineare', fam: 'Sistema lineare', q: 'Quando i titoli hanno flussi in molte date.', h: [
    R`Scrivi $P=M\,d$ con una riga per titolo e una colonna per data.`, R`Inverti la matrice dei flussi.`],
    s: R`$$\begin{pmatrix}101\\102\end{pmatrix}=\begin{pmatrix}104&0\\5&105\end{pmatrix}\begin{pmatrix}d_1\\d_2\end{pmatrix}$$
La matrice è triangolare: $d_1=0{,}97115$, $d_2=0{,}92518$. I tassi seguono come nel bootstrap.` },
  { n: 'Zero coupon sintetico', fam: 'Replica', q: 'Per mostrare come si costruisce il titolo sul mercato.', h: [
    R`Compra $B$ e vendi abbastanza $A$ da annullare il flusso in $t=1$.`, R`Quante unità di $A$? $\frac{5}{104}$.`],
    s: R`Compra 1 titolo $B$, vendi $\frac5{104}=0{,}04808$ titoli $A$.

- Costo: $102-0{,}04808\cdot101=97{,}144$
- In $t=1$: $5-0{,}04808\cdot104=0$
- In $t=2$: $105$

Rendimento: $\left(\frac{105}{97{,}144}\right)^{1/2}-1=3{,}96\%=r_2$.` } ] }
],

flash: [
['tdf-inter', "Che cosa dice l'equazione di Eulero?", R`$u'(c_0)=\beta(1+r)u'(c_1)$: all'ottimo il costo marginale di risparmiare oggi è uguale al beneficio marginale scontato di domani.`],
['tdf-inter', 'Quando il consumo è costante nel tempo?', R`Quando $\beta(1+r)=1$: pazienza e tasso di mercato si compensano.`],
['tdf-inter', 'Che cosa misura $1/\\gamma$ con utilità CRRA?', R`L'elasticità di sostituzione intertemporale: quanto $\ln(c_1/c_0)$ reagisce a $\ln(1+r)$.`],
['tdf-inter', 'Quali ipotesi servono per la separazione di Fisher?', R`Mercato dei capitali perfetto: un solo tasso per dare e prendere a prestito, nessun costo di transazione, nessun vincolo di liquidità.`],
['tdf-utilita', 'Definizione di equivalente certo', R`La somma certa $CE$ tale che $u(CE)=\mathbb E[u(\tilde w)]$.`],
['tdf-utilita', 'CARA e CRRA: che cosa resta costante?', R`Con CARA l'avversione assoluta (la **somma** nel rischioso non dipende dalla ricchezza). Con CRRA quella relativa (la **quota** non dipende dalla ricchezza).`],
['tdf-utilita', 'Quale assioma è violato nel paradosso di Allais?', R`L'assioma di indipendenza.`],
['tdf-utilita', 'Difetti dell\'utilità quadratica', R`Diventa decrescente oltre il punto di sazietà e ha avversione assoluta **crescente** nella ricchezza.`],
['tdf-dom', 'FSD: condizione sulle funzioni di ripartizione', R`$F_A(x)\le F_B(x)$ per ogni $x$, stretta in almeno un punto.`],
['tdf-dom', 'Varianza maggiore a parità di media implica dominanza?', R`No. Serve un mean preserving spread. La varianza minore è necessaria a parità di media, non sufficiente (tranne casi come la normale).`],
['tdf-dom', 'Quale classe di utilità corrisponde alla SSD?', R`Tutte le funzioni non decrescenti e concave.`],
['tdf-port', 'Covarianza di un titolo con il portafoglio di minima varianza', R`È uguale a $\sigma^2_{MV}$ per qualsiasi titolo o portafoglio.`],
['tdf-port', 'Che cosa afferma la separazione in due fondi?', R`Ogni portafoglio di frontiera è combinazione di due portafogli di frontiera qualsiasi. Con $r_f$ i due fondi sono il titolo privo di rischio e il portafoglio di tangenza.`],
['tdf-port', 'Limite della varianza con N titoli equipesati', R`Tende alla **covarianza media**: il rischio comune non si elimina diversificando.`],
['tdf-port', 'Quota ottima nel rischioso (media-varianza)', R`$\alpha^*=\dfrac{\mathbb E[R]-r_f}{a\sigma^2}$`],
['tdf-capm', 'Differenza tra CML e SML', R`CML: asse $\sigma$, solo portafogli efficienti. SML: asse $\beta$, tutti i titoli.`],
['tdf-capm', 'Un titolo con beta negativo può rendere meno di $r_f$?', R`Sì. Fa da assicurazione contro il mercato, quindi gli investitori accettano un rendimento atteso inferiore.`],
['tdf-capm', 'In che cosa consiste la critica di Roll?', R`Il vero portafoglio di mercato non è osservabile, quindi un test del CAPM verifica solo se l'indice usato è efficiente in media-varianza.`],
['tdf-arb', 'Relazione tra $m$, $q_s$ e $p_s$', R`$m_s=q_s/p_s$: il SDF è il prezzo di stato per unità di probabilità.`],
['tdf-arb', 'Quando un mercato è completo?', R`Quando ogni payoff è replicabile: i titoli con payoff linearmente indipendenti sono tanti quanti gli stati.`],
['tdf-arb', 'Perché nel binomiale non servono le probabilità reali?', R`Perché la replica funziona in ogni stato. Le probabilità reali sono già incorporate nel prezzo del sottostante.`],
['tdf-lucas', "Condizione di equilibrio nell'albero di Lucas", R`$c_t=d_t$ e $s_t=1$: il frutto non si conserva e l'agente rappresentativo detiene tutto l'albero.`],
['tdf-lucas', 'Rapporto prezzo/dividendo con utilità log', R`$\dfrac{\beta}{1-\beta}$, indipendente dal processo dei dividendi.`],
['tdf-lucas', "Che cos'è l'equity premium puzzle?", R`Il premio azionario storico è troppo alto per essere spiegato dal CCAPM con un'avversione al rischio plausibile, perché il consumo aggregato varia poco.`],
['tdf-term', 'Forward e spot con curva crescente', R`Il forward sta sopra lo spot della stessa scadenza: è il tasso marginale che fa salire la media.`],
['tdf-term', 'Perché lo yield non basta per confrontare due titoli?', R`Dipende dalla cedola e assume di reinvestire allo stesso tasso. A parità di scadenza cedole diverse danno yield diversi anche senza arbitraggio.`],
['tdf-term', 'Duration di uno zero coupon', R`È uguale alla sua scadenza $T$.`]
].map(([tema, d, r], i) => ({ id: 'f-tdf-' + i, tema, d, r })),

domande: [
['tdf-inter', "Enuncia e dimostra il teorema di separazione di Fisher. Quale ipotesi cade se il tasso debitore è maggiore di quello creditore?", R`- Enunciato: $I^*$ soddisfa $f'(I^*)=1+r$, senza dipendere da $u$.
- Dimostrazione: $I$ entra nel vincolo solo con il VAN; l'utilità ottimizzata cresce in $W$.
- Con due tassi la retta di mercato è spezzata: chi presta usa il tasso creditore, chi si indebita quello debitore, chi non fa nessuna delle due cose sceglie $I$ in base alle preferenze. La separazione cade.`],
['tdf-inter', "Come varia il risparmio quando aumenta il tasso d'interesse? Distingui i casi.", R`- Effetto sostituzione: più risparmio.
- Effetto reddito: dipende dalla posizione, creditore o debitore.
- Con $y_1=0$ e CRRA: più risparmio se $\gamma<1$, meno se $\gamma>1$, invariato con il log.
- Per un debitore i due effetti vanno nella stessa direzione: riduce il debito.`],
['tdf-utilita', "Ricava l'approssimazione di Arrow e Pratt del premio per il rischio.", R`- Definizione: $u(\bar w-\pi)=\mathbb E[u(\bar w+\varepsilon)]$.
- Taylor al primo ordine a sinistra, al secondo a destra.
- Risultato: $\pi\approx\frac12\sigma^2A(\bar w)$, valido per rischi piccoli.`],
['tdf-utilita', 'Confronta utilità CARA, CRRA e quadratica rispetto alla domanda di titoli rischiosi.', R`- CARA: somma investita indipendente dalla ricchezza.
- CRRA: quota indipendente dalla ricchezza; la somma cresce.
- Quadratica: somma decrescente nella ricchezza, implausibile. Però giustifica la media-varianza per qualunque distribuzione.`],
['tdf-dom', "Dimostra che la dominanza di primo ordine equivale all'unanimità degli agenti con utilità crescente.", R`- Integrazione per parti: $\mathbb E[u(A)]-\mathbb E[u(B)]=\int u'(F_B-F_A)dx$.
- Sufficienza: entrambi i fattori sono non negativi.
- Necessità: se $F_A(x_0)>F_B(x_0)$, scegli $u$ a gradino in $x_0$ e ottieni una contraddizione.`],
['tdf-port', "Dimostra che la diversificazione non elimina il rischio sistematico.", R`- Equipesato: $\sigma_p^2=\frac1N\overline{\sigma^2}+\frac{N-1}{N}\overline{\mathrm{cov}}$.
- Per $N\to\infty$ il primo termine va a zero, il secondo alla covarianza media.`],
['tdf-port', 'Quando è giustificato il criterio media-varianza?', R`- Utilità quadratica, per qualunque distribuzione.
- Rendimenti normali (o ellittici), per qualunque utilità concava.
- Altrimenti è un'approssimazione di Taylor al secondo ordine: ignora asimmetria e code.`],
['tdf-capm', 'Ricava la relazione del CAPM dalla tangenza del portafoglio di mercato.', R`- Combina il titolo $i$ e il mercato, deriva $\mu$ e $\sigma$ in $x=0$.
- Imponi che la pendenza sia quella della CML.
- Risolvi per $\mathbb E[R_i]$.
- Ricorda le ipotesi: aspettative omogenee, prestiti illimitati a $r_f$, assenza di attriti.`],
['tdf-capm', 'Due titoli con la stessa volatilità possono avere rendimenti attesi diversi in equilibrio?', R`- Sì: conta la covarianza con il mercato, $\beta_i=\rho_{iM}\sigma_i/\sigma_M$.
- Il rischio specifico si diversifica e non è remunerato.
- Nel grafico $(\sigma,\mu)$ i titoli singoli stanno sotto la CML.`],
['tdf-arb', 'Mostra la relazione tra prezzi di stato, probabilità neutrali al rischio e SDF.', R`- $P=\sum q_sX_s$.
- $p^Q_s=q_s/\sum q=q_s(1+r_f)$, da cui $P=\mathbb E^Q[X]/(1+r_f)$.
- $m_s=q_s/p_s$, da cui $P=\mathbb E[mX]$.
- Con mercati completi sono unici.`],
['tdf-lucas', "Ricava il prezzo dell'albero di Lucas con utilità logaritmica e commenta il risultato.", R`- Eulero con $c=d$, iterazione in avanti e trasversalità.
- $p_t=\frac{\beta}{1-\beta}d_t$.
- Le notizie sui dividendi futuri non muovono il prezzo: effetto reddito e sostituzione si compensano.`],
['tdf-lucas', "Che cos'è l'equity premium puzzle e quali spiegazioni sono state proposte?", R`- $\mathbb E[R]-R_f\approx\gamma\,\mathrm{Cov}(\Delta c,R)$ e il consumo è poco volatile: serve un $\gamma$ molto alto.
- Si aggiunge il risk-free rate puzzle.
- Proposte: abitudini nel consumo, preferenze di Epstein e Zin con rischio di lungo periodo, disastri rari, mercati incompleti.`],
['tdf-term', 'Confronta la teoria delle aspettative e quella della preferenza per la liquidità.', R`- Aspettative pure: il forward è il tasso spot atteso.
- Liquidità: il forward supera il tasso atteso di un premio.
- Una curva crescente è quindi compatibile anche con tassi attesi costanti.`],
['tdf-term', "Dimostra che il tasso forward è determinato dall'assenza di arbitraggio.", R`- Compra uno zero in $t-1$ e finanzialo vendendo $d_{t-1}/d_t$ zero in $t$: costo nullo oggi.
- Il tasso implicito è $d_{t-1}/d_t-1$.
- Se il mercato quota un tasso diverso, prendi la posizione opposta e incassa la differenza.`]
].map(([tema, d, r], i) => ({ id: 'd-tdf-' + i, tema, d, r }))
};
