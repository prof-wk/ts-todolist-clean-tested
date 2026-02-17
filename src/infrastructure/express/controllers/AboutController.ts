import {Request, Response} from "express";

export class AboutController {
  handle = async (req: Request, res: Response) => {
    res.render("about");
  };
}
