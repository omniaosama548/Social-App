
export interface IPost {
  _id:       ID;
  body:      string;
  image:     string;
  user:      User;
  createdAt: Date;
  comments:  Comment[];
  id:        ID;
}

export enum ID {
  The6665D220594C3191507A33Dc = "6665d220594c3191507a33dc",
}

export interface Comment {
  _id:            string;
  content?:       string;
  commentCreator: User;
  post:           ID;
  createdAt:      Date;
}

export interface User {
  _id:   string;
  name:  string;
  photo: string;
}
