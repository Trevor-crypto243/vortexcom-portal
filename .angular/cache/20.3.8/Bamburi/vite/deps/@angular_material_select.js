import {
  MAT_SELECT_CONFIG,
  MAT_SELECT_SCROLL_STRATEGY,
  MAT_SELECT_SCROLL_STRATEGY_PROVIDER,
  MAT_SELECT_SCROLL_STRATEGY_PROVIDER_FACTORY,
  MAT_SELECT_TRIGGER,
  MatSelect,
  MatSelectChange,
  MatSelectModule,
  MatSelectTrigger
} from "./chunk-EW3NCT73.js";
import "./chunk-GE5JM22S.js";
import "./chunk-XA3EVXH3.js";
import "./chunk-3PX7RKX4.js";
import {
  MatOptgroup,
  MatOption
} from "./chunk-4LWE4N64.js";
import "./chunk-C56VLZ5U.js";
import {
  MatError,
  MatFormField,
  MatHint,
  MatLabel,
  MatPrefix,
  MatSuffix
} from "./chunk-EDWSZU6E.js";
import "./chunk-HPFUXNVP.js";
import "./chunk-W4JNZARG.js";
import "./chunk-FDLPYFTJ.js";
import "./chunk-C2AQ63V2.js";
import "./chunk-2OIJXBNH.js";
import "./chunk-NHWOSJLO.js";
import "./chunk-U372GB2Z.js";
import "./chunk-P6EB74KO.js";
import "./chunk-OX3NRC6A.js";
import "./chunk-SG3L5EIN.js";
import "./chunk-ECURCF4R.js";
import "./chunk-VENV3F3G.js";
import "./chunk-L2BZS5YT.js";
import "./chunk-JVWWDURE.js";
import "./chunk-DA2DT66C.js";
import "./chunk-NB2TJXOY.js";
import "./chunk-GX23IRDK.js";
import "./chunk-MDKL7SAT.js";
import "./chunk-T4W7CMZ4.js";
import "./chunk-UQFOMQP2.js";
import "./chunk-5JKFW7ED.js";
import "./chunk-2ZKSKDON.js";
import "./chunk-HYDGFALT.js";
import "./chunk-5EG33CFQ.js";
import "./chunk-YWVJCCLG.js";
import "./chunk-HIXKYBRU.js";
import "./chunk-RWIPKUKO.js";
import "./chunk-HMQB5NM2.js";
import "./chunk-ZI4J2DEW.js";
import "./chunk-B7NDPCBF.js";
import "./chunk-R4DALVGK.js";
import "./chunk-AGCF4D2E.js";
import "./chunk-7LFO7CLP.js";
import "./chunk-JRFR6BLO.js";
import "./chunk-HWYXSU2G.js";
import "./chunk-MARUHEWW.js";
import "./chunk-C42J3HML.js";

// node_modules/@angular/material/fesm2022/select.mjs
var matSelectAnimations = {
  // Represents
  // trigger('transformPanel', [
  //   state(
  //     'void',
  //     style({
  //       opacity: 0,
  //       transform: 'scale(1, 0.8)',
  //     }),
  //   ),
  //   transition(
  //     'void => showing',
  //     animate(
  //       '120ms cubic-bezier(0, 0, 0.2, 1)',
  //       style({
  //         opacity: 1,
  //         transform: 'scale(1, 1)',
  //       }),
  //     ),
  //   ),
  //   transition('* => void', animate('100ms linear', style({opacity: 0}))),
  // ])
  /** This animation transforms the select's overlay panel on and off the page. */
  transformPanel: {
    type: 7,
    name: "transformPanel",
    definitions: [
      {
        type: 0,
        name: "void",
        styles: {
          type: 6,
          styles: { opacity: 0, transform: "scale(1, 0.8)" },
          offset: null
        }
      },
      {
        type: 1,
        expr: "void => showing",
        animation: {
          type: 4,
          styles: {
            type: 6,
            styles: { opacity: 1, transform: "scale(1, 1)" },
            offset: null
          },
          timings: "120ms cubic-bezier(0, 0, 0.2, 1)"
        },
        options: null
      },
      {
        type: 1,
        expr: "* => void",
        animation: {
          type: 4,
          styles: { type: 6, styles: { opacity: 0 }, offset: null },
          timings: "100ms linear"
        },
        options: null
      }
    ],
    options: {}
  }
};
export {
  MAT_SELECT_CONFIG,
  MAT_SELECT_SCROLL_STRATEGY,
  MAT_SELECT_SCROLL_STRATEGY_PROVIDER,
  MAT_SELECT_SCROLL_STRATEGY_PROVIDER_FACTORY,
  MAT_SELECT_TRIGGER,
  MatError,
  MatFormField,
  MatHint,
  MatLabel,
  MatOptgroup,
  MatOption,
  MatPrefix,
  MatSelect,
  MatSelectChange,
  MatSelectModule,
  MatSelectTrigger,
  MatSuffix,
  matSelectAnimations
};
//# sourceMappingURL=@angular_material_select.js.map
