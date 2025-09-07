// src/content/course.ts
import { CardItem } from "@site/src/types";
import { course1, course2, course3 } from "../../courses";

export const ResourceList: CardItem[] = [ 
  {
    title: course1[0].label,
    desciption: '',
    tag: 'course',
    url: "docs/crs1mdl1lsn1",
    imageUrl: "/img/doc/course1/course1-icon.png"
  },
  {
    title: course2[0].label,
    desciption: '',
    tag: 'course',
    url: "docs/crs2mdl1lsn1",
    imageUrl: "/img/doc/course2/course2-icon.JPG"
  },
  {
    title: course3[0].label,
    desciption: '',
    tag: 'curriculum',
    url: "docs/crs3mdl1lsn1",
    imageUrl: "/img/doc/course3/course3-icon.png"
  },
];

