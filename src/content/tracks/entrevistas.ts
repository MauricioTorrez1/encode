// Ruta Entrevistas: patrones de algoritmos y problemas de Fácil a Casi imposible.
import theory from '../theory/entrevistas.md?raw'
import { track, withTheory } from '../dsl'
import u12 from './iv/u1-2'
import u34 from './iv/u3-4'
import u56 from './iv/u5-6'
import u7 from './iv/u7'
import u89 from './iv/u8-9'

export default withTheory(track('entrevistas', 'python', [...u12, ...u34, ...u56, ...u7, ...u89]), theory)
