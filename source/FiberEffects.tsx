import React, { useEffect } from 'react'
import { useThree } from '@react-three/fiber'
import {
  Bloom,
  ChromaticAberration,
  EffectComposer,
  N8AO,
  Noise,
  ToneMapping,
  Vignette,
} from '@react-three/postprocessing'
import { ToneMappingMode, BlendFunction } from 'postprocessing'
import { HalfFloatType, Vector2 } from 'three'

const offset = new Vector2(0.0008, 0.0008)
// Mount once inside a Fiber Canvas instead of calling the native game compositor.
export function PostProcessing() {
  const renderer = useThree((s) => s.gl)
  useEffect(() => {
    const previous = renderer.toneMappingExposure
    renderer.toneMappingExposure = 1.1
    return () => {
      renderer.toneMappingExposure = previous
    }
  }, [renderer])
  return (
    <EffectComposer multisampling={0} frameBufferType={HalfFloatType}>
      <N8AO
        aoRadius={0.32}
        distanceFalloff={0.65}
        intensity={1.6}
        quality="medium"
        halfRes
        depthAwareUpsampling
      />
      <Bloom
        luminanceThreshold={1}
        luminanceSmoothing={0.09}
        mipmapBlur
        intensity={1.32}
      />
      <ChromaticAberration
        offset={offset}
        radialModulation
        modulationOffset={0.22}
      />
      <Vignette offset={0.24} darkness={0.65} />
      <ToneMapping mode={ToneMappingMode.ACES_FILMIC} />
      <Noise opacity={0.025} blendFunction={BlendFunction.SOFT_LIGHT} />
    </EffectComposer>
  )
}
