# Modelos reales

| Archivos | Origen | Licencia | Cambios |
|---|---|---|---|
| `arsat_*.glb` | [ARSAT 3D v3](https://commons.wikimedia.org/wiki/File:ARSAT_3D_v3_bisagra.stl), plataforma ARSAT-3K, de **3DU Digital** | [CC BY 3.0](https://creativecommons.org/licenses/by/3.0/): hay que citar la autoría | Cortado en piezas, simplificado y coloreado. Los paneles abiertos están rehechos |
| `ariane_*` | [Ariane 5 model](https://sketchfab.com/3d-models/ariane-5-model-88a1de562245402da653bc1ae92b1b91), de **Yanis (notbadworks)**, Sketchfab | [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/): hay que citar la autoría | Separado en piezas y simplificado. Agregados: motor y adaptador de la etapa superior, bandera y "ARSAT-1" en la cofia |
| `orion_*.glb` | [Orion Capsule](https://github.com/nasa/NASA-3D-Resources/tree/master/3D%20Printing/Orion%20Capsule), **NASA 3D Resources** | Uso libre según las pautas de medios de la NASA. No implica aval de la NASA | Cortado en escudo y cápsula, simplificado y coloreado |
| `heli*`, `rover*`, `robonaut*` | [Ingenuity](https://github.com/nasa/NASA-3D-Resources/tree/master/3D%20Models/Ingenuity%20Mars%20Helicopter), [Perseverance](https://github.com/nasa/NASA-3D-Resources/tree/master/3D%20Models/Mars%202020%20Perseverance%20Rover) y [Robonaut 2](https://github.com/nasa/NASA-3D-Resources/tree/master/3D%20Models/Robonaut%202), **NASA 3D Resources** | Igual que Orion | Cortados en piezas y simplificados. Texturas unidas en una lámina, sin los logos de NASA y JPL. Mástil del rover levantado. Robonaut 2 viene sin colores: se pintó según fotos de la NASA |

El ARSAT-1 está pintado según las [fotos de su armado en INVAP](https://commons.wikimedia.org/wiki/File:ARSAT-1_En_INVAP.jpg): cuerpo negro, laterales espejados y antena dorada por detrás. Se le quitó el cartel que el autor había tallado atrás. Las alas (dos paneles y soporte en triángulo) siguen la forma del kit de INVAP. Los parches cobrizos y los propulsores traseros son una interpretación nuestra.

El módulo de servicio de Orion, sus alas y la tapa, y las alas y el motor del ARSAT-1 están hechos en código.

## Originales (`originales/`, no se publican)

| Carpeta | Uso |
|---|---|
| `arsat-3dudigital`, `ariane5`, `orion-nasa` | Fuente de los archivos de arriba |
| `arsat1-invap` | [Kitcard ARSAT-1](https://www.printables.com/model/1040713-kitcard-arsat-1) de INVAP, licencia GPL v3. Solo como referencia de forma: es una plancha para imprimir y encastrar. No se copió su geometría; si se usa, el resultado debe compartirse con la misma licencia |

Los logos de ESA y CNES que traían los propulsores se taparon (`herramientas/quitar-logos.py`): usarlos exige permiso.
