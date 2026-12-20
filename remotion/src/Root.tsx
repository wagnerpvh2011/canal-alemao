import {CapaLudwig} from './CapaLudwig';
import {ShortLudwig, TOTAL_LUDWIG} from './ShortLudwig';
import {Composition} from 'remotion';
import {BornAs, TOTAL} from './Video';
import {Teil1, TOTAL1} from './Teil1';
import {Teil2, TOTAL2} from './Teil2';
import {Teil3, TOTAL3} from './Teil3';
import {Gancho2, TOTAL_G2} from './Gancho2';
import {Gancho3, TOTAL_G3} from './Gancho3';
import {Teil1v2, TOTAL1V2} from './Teil1v2';
import {Teil2v2, TOTAL2V2} from './Teil2v2';
import {Teil3v2, TOTAL3V2} from './Teil3v2';
import {Teil4v2, TOTAL4V2} from './Teil4v2';
import {Teil5v2, TOTAL5V2} from './Teil5v2';
import {Teil6v2, TOTAL6V2} from './Teil6v2';
import {Identidade} from './identidade';
import {GanchoCine, GanchoMix, TOTAL_CINE} from './GanchoCine';
import {GanchoV3, TOTAL_G_V3} from './GanchoV3';
import {Teil1v3, TOTAL1V3} from './v3';

export const RemotionRoot: React.FC = () => (
  <>
  <Composition id="DasslerTeil1" component={Teil1} durationInFrames={Math.round(TOTAL1 * 30)} fps={30} width={1920} height={1080} />
  <Composition id="DasslerTeil2" component={Teil2} durationInFrames={Math.round(TOTAL2 * 30)} fps={30} width={1920} height={1080} />
  <Composition id="DasslerTeil3" component={Teil3} durationInFrames={Math.round(TOTAL3 * 30)} fps={30} width={1920} height={1080} />
  <Composition id="DasslerGanchoTeste" component={Gancho2} durationInFrames={Math.round(TOTAL_G2 * 30)} fps={30} width={1920} height={1080} />
  <Composition id="DasslerGanchoTeste2" component={Gancho3} durationInFrames={Math.round(TOTAL_G3 * 30)} fps={30} width={1920} height={1080} />
  <Composition id="DasslerV2Teil1" component={Teil1v2} durationInFrames={Math.round(TOTAL1V2 * 30)} fps={30} width={1920} height={1080} />
  <Composition id="DasslerV2Teil2" component={Teil2v2} durationInFrames={Math.round(TOTAL2V2 * 30)} fps={30} width={1920} height={1080} />
  <Composition id="DasslerV2Teil3" component={Teil3v2} durationInFrames={Math.round(TOTAL3V2 * 30)} fps={30} width={1920} height={1080} />
  <Composition id="DasslerV2Teil4" component={Teil4v2} durationInFrames={Math.round(TOTAL4V2 * 30)} fps={30} width={1920} height={1080} />
  <Composition id="DasslerV2Teil5" component={Teil5v2} durationInFrames={Math.round(TOTAL5V2 * 30)} fps={30} width={1920} height={1080} />
  <Composition id="DasslerV2Teil6" component={Teil6v2} durationInFrames={Math.round(TOTAL6V2 * 30)} fps={30} width={1920} height={1080} />
  <Composition id="ShortLudwig" component={ShortLudwig} durationInFrames={Math.round(TOTAL_LUDWIG * 30)} fps={30} width={1080} height={1920} />
  <Composition id="CapaLudwig" component={CapaLudwig} durationInFrames={1} fps={30} width={1080} height={1920} />
  {[0, 1, 2, 3, 4].map((v) => <Composition key={v} id={`Identidade${v + 1}`} component={Identidade} defaultProps={{v}} durationInFrames={1} fps={30} width={1920} height={1080} />)}
  <Composition id="DasslerGanchoCine" component={GanchoCine} durationInFrames={Math.round(TOTAL_CINE * 30)} fps={30} width={1920} height={1080} />
  <Composition id="DasslerGanchoMix" component={GanchoMix} durationInFrames={Math.round(TOTAL_CINE * 30)} fps={30} width={1920} height={1080} />
  <Composition id="DasslerV3Gancho" component={GanchoV3} durationInFrames={Math.round(TOTAL_G_V3 * 30)} fps={30} width={1920} height={1080} />
  <Composition id="DasslerV3Teil1" component={Teil1v3} durationInFrames={Math.round(TOTAL1V3 * 30)} fps={30} width={1920} height={1080} />
  <Composition id="BornAsBeethoven" component={BornAs} durationInFrames={Math.round(TOTAL * 30)} fps={30} width={1920} height={1080} />
  </>
);
