export interface CourseResponse {
  data: Data[];
  meta: Meta;
}

export interface Data {
  id: number;
  title: string;
  detail: string;
  date: Date;
  view: number;
  picture: string;
}

export interface Meta {
  status: string;
  status_code: number;
}
