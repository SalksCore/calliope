// Accueil de Calliope (maquette calliope.html).
import Link from 'next/link';
import { SplitTitle } from '@/components/salks/Kit';
import { Models } from './Models';

export function Content({ faq }: { faq: [string, string][] }) {
  return (
    <>
      <section className="hero">
        <div className="c">
          <div>
            <span className="tag">Fait par des lycéens, pour des lycéens</span>
            <SplitTitle>
              Prépare tes textes du bac <span className="hl">sans te compliquer la vie.</span>
            </SplitTitle>
            <p className="lead r">
              Tu ranges ton texte, tes citations et tes analyses dans une fiche propre, pour l’oral ou pour la dissertation. Tu la télécharges en PDF ou en Word.
            </p>
            <div className="cta r">
              <Link className="btn p" href="/fiches/">Créer ma fiche</Link>
              <a className="btn s" href="#modeles">
                Voir les modèles
              </a>
            </div>
            <div className="facts r">
              <div>
                <b>Gratuit</b>
                <span>sans inscription</span>
              </div>
              <div>
                <b>0 serveur</b>
                <span>tes textes restent chez toi</span>
              </div>
              <div>
                <b>AGPL</b>
                <span>code ouvert</span>
              </div>
            </div>
          </div>
          <div className="stage" aria-hidden="true">
            <div className="grid-bg" />
            <div className="glow" />
            <div className="hero-sheet" data-par="-30">
              <div className="tpl-tabs">
                <span className="pill">Modèle Calliope</span>
              </div>
              <div data-cycle="3200">
                <div className="sheet tpl">
                  <h4>« Demain, dès l’aube… »</h4>
                  <div className="meta">Victor Hugo · Les Contemplations (1856) · Texte n°4</div>
                  <div className="sec">Problématique</div>
                  <p>Comment Hugo transforme-t-il un trajet vers une tombe en déclaration d’amour à sa fille ?</p>
                  <div className="sec">I. Un départ décidé · v. 1-4</div>
                  <span className="q">« Je partirai. Vois-tu, je sais que tu m’attends. »</span>
                  <p className="pr">
                    <b>Futur de certitude, apostrophe.</b> Le poète parle à sa fille comme si elle était vivante.
                  </p>
                  <div className="sec">II. Une marche solitaire · v. 5-8</div>
                  <span className="q">« Seul, inconnu, le dos courbé, les mains croisées »</span>
                  <p className="pr">
                    <b>Rythme ternaire.</b> Le corps du marcheur dit le deuil.
                  </p>
                </div>
                <div className="sheet tpl cl">
                  <h4>« Demain, dès l’aube… »</h4>
                  <div className="meta">Victor Hugo · Les Contemplations (1856) · Texte n°4</div>
                  <div className="sec">Problématique</div>
                  <p>Comment Hugo transforme-t-il un trajet vers une tombe en déclaration d’amour à sa fille ?</p>
                  <div className="sec">I. Un départ décidé · v. 1-4</div>
                  <span className="q">« Je partirai. Vois-tu, je sais que tu m’attends. »</span>
                  <p className="pr">
                    <b>Futur de certitude, apostrophe.</b> Le poète parle à sa fille comme si elle était vivante.
                  </p>
                  <div className="sec">II. Une marche solitaire · v. 5-8</div>
                  <span className="q">« Seul, inconnu, le dos courbé, les mains croisées »</span>
                  <p className="pr">
                    <b>Rythme ternaire.</b> Le corps du marcheur dit le deuil.
                  </p>
                </div>
                <div className="sheet tpl en">
                  <h4>« Demain, dès l’aube… »</h4>
                  <div className="meta">Victor Hugo · Les Contemplations (1856) · Texte n°4</div>
                  <div className="sec">Problématique</div>
                  <p>Comment Hugo transforme-t-il un trajet vers une tombe en déclaration d’amour à sa fille ?</p>
                  <div className="sec">I. Un départ décidé · v. 1-4</div>
                  <span className="q">« Je partirai. Vois-tu, je sais que tu m’attends. »</span>
                  <p className="pr">
                    <b>Futur de certitude, apostrophe.</b> Le poète parle à sa fille comme si elle était vivante.
                  </p>
                  <div className="sec">II. Une marche solitaire · v. 5-8</div>
                  <span className="q">« Seul, inconnu, le dos courbé, les mains croisées »</span>
                  <p className="pr">
                    <b>Rythme ternaire.</b> Le corps du marcheur dit le deuil.
                  </p>
                </div>
              </div>
            </div>
            <div className="win chip-form float" data-par="40">
              <label>Citation</label>
              <div className="in" data-type="« Je ne regarderai ni l’or du soir qui tombe »" />
              <label>Procédé</label>
              <div className="in">Négation totale</div>
            </div>
          </div>
        </div>
      </section>
      <div className="strip" aria-label="En bref">
        <div className="marq">
          <span>Explication linéaire</span>
          <span>Dissertation</span>
          <span>Export PDF et Word</span>
          <span>Tableau d’explicitation</span>
          <span>Sans compte</span>
          <span>Rien ne part sur un serveur</span>
          <span>Couleurs au choix</span>
          <span>Voie générale et technologique</span>
          <span>Explication linéaire</span>
          <span>Dissertation</span>
          <span>Export PDF et Word</span>
          <span>Tableau d’explicitation</span>
          <span>Sans compte</span>
          <span>Rien ne part sur un serveur</span>
          <span>Couleurs au choix</span>
          <span>Voie générale et technologique</span>
        </div>
      </div>
      <section className="band screens" id="comment">
        <div className="c">
          <div className="head r">
            <span className="tag">Comment ça marche</span>
            <h2>Quatre étapes, et ta fiche est prête.</h2>
          </div>
          <div className="sc">
            <div className="steps">
              <div className="step on" data-i="0">
                <span className="k">Étape 1 · Le format</span>
                <h3>Tu choisis ce que tu prépares.</h3>
                <p>Une explication linéaire pour l’oral, une fiche d’œuvre pour la dissertation, ou un tableau d’explicitation.</p>
                <div className="mini tall" />
              </div>
              <div className="step" data-i="1" data-wide="1">
                <span className="k">Étape 2 · La fiche</span>
                <h3>Tu remplis, l’aperçu suit.</h3>
                <p>Introduction, problématique, mouvements avec leurs vers. À droite, la fiche se met en page pendant que tu écris.</p>
                <div className="mini" />
              </div>
              <div className="step" data-i="2" data-wide="1">
                <span className="k">Étape 3 · Les analyses</span>
                <h3>Chaque citation garde son procédé.</h3>
                <p>Citation, ligne, procédé, ce que ça veut dire. Tout reste ensemble, et en un clic la fiche devient un tableau d’explicitation.</p>
                <div className="mini" />
              </div>
              <div className="step" data-i="3">
                <span className="k">Étape 4 · Le fichier</span>
                <h3>PDF pour imprimer, Word pour retoucher.</h3>
                <p>Fiche ou tableau, dans la couleur que tu veux. Le fichier est fabriqué sur ton appareil : rien ne part sur un serveur.</p>
                <div className="mini tall" />
              </div>
            </div>
            <div className="sticky" aria-hidden="true">
              <div className="dev" id="dev">
                <div className="scr on">
                  <div className="scr-pad">
                    <b style={{ font: '600 16px var(--font-sora),Sora,sans-serif' }}>Nouvelle fiche</b>
                    <div className="fmt on">
                      <b>Explication linéaire</b>
                      <span>Oral · 5 parties</span>
                    </div>
                    <div className="fmt">
                      <b>Dissertation</b>
                      <span>Œuvre intégrale · fiche de lecture</span>
                    </div>
                    <div className="fmt">
                      <b>Tableau d’explicitation</b>
                      <span>Nommer, citer, justifier, expliciter</span>
                    </div>
                    <div className="ln" style={{ width: '70%', marginTop: 'auto' }} />
                    <div className="ln" style={{ width: '45%' }} />
                  </div>
                </div>
                <div className="scr">
                  <div className="ed">
                    <div className="col">
                      <b>Introduction</b>
                      <div className="f">Poème écrit pour Léopoldine, quatre ans après sa mort…</div>
                      <b>Problématique</b>
                      <div className="f">Comment Hugo transforme-t-il un trajet vers une tombe…</div>
                      <b>Mouvement I</b>
                      <div className="f">Un départ décidé · v. 1-4</div>
                    </div>
                    <div className="sheet">
                      <h4>« Demain, dès l’aube… »</h4>
                      <div className="meta">Hugo · 1856</div>
                      <div className="sec">Problématique</div>
                      <p>Comment Hugo transforme-t-il un trajet vers une tombe en déclaration d’amour ?</p>
                      <div className="sec">I. Un départ décidé</div>
                    </div>
                  </div>
                </div>
                <div className="scr">
                  <div className="ed">
                    <div className="col">
                      <b>Citation</b>
                      <div className="f">« Je marcherai les yeux fixés sur mes pensées »</div>
                      <b>Procédé</b>
                      <div className="f">Hyperbole, champ lexical de l’intériorité</div>
                      <b>Analyse</b>
                      <div className="f">Le paysage n’existe plus : seul compte le souvenir.</div>
                    </div>
                    <div className="sheet">
                      <div className="sec">II. Une marche solitaire</div>
                      <span className="q">« Je marcherai les yeux fixés sur mes pensées »</span>
                      <p className="pr">
                        <b>Hyperbole.</b> Le paysage n’existe plus.
                      </p>
                    </div>
                  </div>
                </div>
                <div className="scr">
                  <div className="dl">
                    <div className="file">
                      <b>PDF</b>
                      <span>Pour imprimer</span>
                    </div>
                    <div className="file">
                      <b>DOCX</b>
                      <span>Pour retoucher</span>
                    </div>
                  </div>
                </div>
              </div>
              <div className="dots-nav">
                <i className="on" />
                <i />
                <i />
                <i />
              </div>
            </div>
          </div>
        </div>
      </section>
      <section className="band" id="modeles">
        <div className="c">
          <div className="head r">
            <span className="tag">Modèles d’export</span>
            <h2>Les vrais modèles, sur une vraie fiche.</h2>
            <p className="lead">Choisis un modèle, une couleur, une fiche ou un tableau. Ce que tu vois ici est le PDF que tu téléchargeras.</p>
          </div>
          <Models />
        </div>
      </section>
      <section className="band" id="formats" style={{ paddingTop: '0' }}>
        <div className="c">
          <div className="head r">
            <span className="tag">Formats</span>
            <h2>Ce qu’on te demande au bac de français.</h2>
          </div>
          <div className="feats">
            <div className="feat r">
              <svg viewBox="0 0 40 40" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round">
                <path d="M8 10h24M8 17h18M8 24h22M8 31h12" />
              </svg>
              <h3>Explication linéaire</h3>
              <p>Introduction et conclusion, problématique, mouvements numérotés avec leurs vers, citations analysées et question de grammaire.</p>
            </div>
            <div className="feat r" style={{ transitionDelay: '.1s' }}>
              <svg viewBox="0 0 40 40" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinejoin="round">
                <path d="M8 7h17l7 7v19H8Z" />
                <path d="M25 7v7h7" />
              </svg>
              <h3>Dissertation</h3>
              <p>
                Couverture, auteur, date, genre, contexte, résumé, thèmes, citations clés et sujets possibles avec leur plan. Elle sert aussi pour l’entretien.
              </p>
            </div>
            <div className="feat r" style={{ transitionDelay: '.2s' }}>
              <svg viewBox="0 0 40 40" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round">
                <rect x="7" y="8" width="26" height="24" rx="2" />
                <path d="M7 15h26M16 8v24M25 8v24" />
              </svg>
              <h3>Tableau d’explicitation</h3>
              <p>Le mode 3 : une ligne par idée, avec le procédé à nommer, la citation, sa ligne et l’explication. Tu le crées de zéro ou à partir d’une fiche déjà remplie, sans la modifier.</p>
            </div>
          </div>
        </div>
      </section>
      <section className="band" id="donnees" style={{ paddingTop: '0' }}>
        <div className="c">
          <div className="panel split">
            <div className="tx r">
              <span className="tag">Tes données</span>
              <h2>Tout se passe dans ton navigateur.</h2>
              <p className="lead">
                Pas de compte, pas de serveur qui lit tes textes, pas de pub. Pour passer d’un ordinateur à l’autre, tu enregistres tes fiches dans un fichier .json.
              </p>
            </div>
            <ul className="checks r">
              <li>
                <span>
                  <b>Fiches enregistrées sur ton appareil.</b> Elles restent là quand tu reviens.
                </span>
              </li>
              <li>
                <span>
                  <b>Exports fabriqués en local.</b> Le PDF et le Word ne passent par aucun service.
                </span>
              </li>
              <li>
                <span>
                  <b>Aucun cookie de suivi.</b> Juste ce qu’il faut pour retenir ton thème.
                </span>
              </li>
              <li>
                <span>
                  <b>Code sous licence GNU AGPL-3.0.</b> <code>npm install</code> puis <code>npm run dev</code>{' '}
                  pour le lancer chez toi.
                </span>
              </li>
            </ul>
          </div>
        </div>
      </section>
      <section className="band" id="questions" style={{ paddingTop: '0' }}>
        <div className="c faq">
          <div className="r" style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
            <span className="tag">Questions</span>
            <h2>Avant de commencer.</h2>
          </div>
          <div className="r">
            {faq.map(([q, a], k) => (
              <details key={q} open={k === 0}>
                <summary>{q}</summary>
                <p>{a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>
      <section className="band" style={{ paddingTop: '0' }}>
        <div className="c final r">
          <svg className="gl" viewBox="0 0 32 32" aria-hidden="true">
            <path fill="currentColor" d="M16 2 26 14 16 30 6 14Z" />
            <path stroke="var(--bg)" strokeWidth="2" d="M16 30V17" />
            <circle cx="16" cy="14.5" r="2.6" fill="var(--bg)" />
          </svg>
          <h2>Ton premier texte t’attend.</h2>
          <p className="lead">Commence avec l’exemple de Hugo déjà rempli, puis remplace-le par le tien.</p>
          <div className="cta">
            <Link className="btn p" href="/fiches/">Créer ma fiche</Link>
            <a className="btn s" href="https://github.com/SalksCore/calliope">
              Code source
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
