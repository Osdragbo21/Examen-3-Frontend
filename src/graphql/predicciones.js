import { gql } from '@apollo/client/core';

/**
 * Predice el siguiente valor de una señal temporal usando la Transformada de Laplace Discreta.
 * @param {Int} senalId - El ID de la señal a analizar.
 * @param {Float} factorS - Factor de decaimiento 's' en Laplace. Relación: α = exp(-s).
 */
export const PREDICCION_SENAL_LAPLACE = gql`
  query PrediccionSenalLaplace($senalId: Int!, $factorS: Float!) {
    predecirSiguienteMuestra(senalId: $senalId, factorS: $factorS) {
      valor_predicho
      factor_alpha
      valor_z
      confianza_pct
      muestras_analizadas
    }
  }
`;