import { instigpt } from "./instigpt";
import { revt2v } from "./revt2v";
import { rizzume } from "./rizzume";
import { algologs } from "./algologs";
import { coldmailer } from "./coldmailer";
import { payflow } from "./payflow";
import { multiway } from "./multiway";
import { btsp } from "./btsp";

export type { ProjectContent, ProjectSection, MediaItem, ProjectLink } from "./types";

// Array order is the display order: industry and research work first.
export const projects = [instigpt, revt2v, rizzume, algologs, coldmailer, payflow, multiway, btsp];
