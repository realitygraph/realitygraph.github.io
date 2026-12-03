# RealityGraph: Semantic Scene Graphs with Rich Object Relationships in Augmented Reality

This repository contains the project website for **RealityGraph: Semantic Scene Graphs with Rich Object Relationships in Augmented Reality**.

The website summarizes the paper: RealityGraph is an augmented reality framework that builds a semantic scene graph (SSG) with topological and semantic object relationships from real-world scans, uses it to power a situated user interface agent on a Meta Quest 3 (spatial search, navigation, object counting, IoT control, and multi-room search), and lets users inspect and correct the graph directly in AR. The SSG outperforms prior approaches on open-vocabulary 3D segmentation and 3D object grounding. Two exploratory user studies show that the agent supports real-world tasks and that showing object relationships makes AR tasks faster and more accurate than a node-only baseline. A further evaluation shows that situated authoring improves the quality of the SSG.

## Authors

- Michael Pabst<sup>1,2</sup>
- Jan Kolberg<sup>1</sup>
- Verena Biener<sup>1</sup>
- Thinesh Thiyakesan Ponbagavathi<sup>3</sup>
- Shohei Mori<sup>1</sup>
- Alina Roitberg<sup>3</sup>
- Dieter Schmalstieg<sup>1,4</sup>

<sup>1</sup>Visualization Research Center (VISUS), University of Stuttgart, Germany  
<sup>2</sup>International Max Planck Research School for Intelligent Systems (IMPRS-IS), Germany  
<sup>3</sup>University of Hildesheim, Germany  
<sup>4</sup>Graz University of Technology, Austria

Contact: michael.pabst@visus.uni-stuttgart.de

## Website

Open `index.html` in a browser to view the project page locally.

Sections: Abstract, At a Glance, The RealityGraph Framework (architecture, scene graph generation), Interacting with the Scene Graph, Situated Scene Graph Authoring, Technical Evaluation (segmentation, grounding, edge ablation, authoring), User Study 1 (AR user interface agent), User Study 2 (object relationships in AR), Design Implications, Conclusion, BibTeX, Acknowledgments.

The arXiv button in the header and the `eprint` field in the BibTeX are prepared but commented out (search for `TODO` in `index.html`). Enable them once the arXiv ID is available.

### Assets

All figures are taken from the paper and resized for the web.

| File | Content |
| --- | --- |
| `static/images/teaser.jpg` | Teaser: SSG lifecycle (initial generation, authoring, interaction) |
| `static/images/relationship_visualization.jpg` | Semantic relationships with hidden objects |
| `static/images/software_architecture.jpg` | Client-server software architecture |
| `static/images/user_interface_agent.jpg` | Tasks supported by the user interface agent |
| `static/images/multi_room_search.jpg` | Multi-room search with a world in miniature |
| `static/images/ar_ssg_authoring_interface.jpg` | AR authoring interface |
| `static/images/hitl_authoring.jpg` | Human-in-the-loop authoring sequence |
| `static/images/qual_results_ssg.jpg` | Qualitative grounding result on FunGraph3D |
| `static/images/halie_task_survey.png`, `halie_survey.png` | User study 1 questionnaire results |
| `static/images/dev_assoc_rel_study.jpg`, `obj_part_rel_study.jpg` | User study 2 setups (device-to-device and object-part association) |
| `static/images/favicon.svg`, `favicon-32.png`, `apple-touch-icon.png` | Scene-graph favicon (SVG source and PNG fallbacks) |

## Citation

If you find this work useful, please cite:

```bibtex
@article{pabst2026realitygraph,
  author  = {Pabst, Michael and Kolberg, Jan and Biener, Verena and Thiyakesan Ponbagavathi, Thinesh and Mori, Shohei and Roitberg, Alina and Schmalstieg, Dieter},
  title   = {RealityGraph: Semantic Scene Graphs with Rich Object Relationships in Augmented Reality},
  journal = {arXiv preprint},
  year    = {2026},
}
```

## Website License

This website is based on the Nerfies project page template. The original template is licensed under the [Creative Commons Attribution-ShareAlike 4.0 International License](http://creativecommons.org/licenses/by-sa/4.0/).
