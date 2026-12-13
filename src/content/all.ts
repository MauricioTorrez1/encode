// Todas las rutas importadas de forma estática (para tests y verificador). La app las carga en diferido.
import entrevistas from './tracks/entrevistas'
import fund from './tracks/fund'
import git from './tracks/git'
import go from './tracks/go'
import ingles from './tracks/ingles'
import java from './tracks/java'
import python from './tracks/python'
import redes from './tracks/redes'
import rust from './tracks/rust'
import sistemas from './tracks/sistemas'

export const ALL_TRACKS = [fund, python, java, go, rust, git, redes, sistemas, ingles, entrevistas]
