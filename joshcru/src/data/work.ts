// One entry in a list of projects. `to` is an internal route, and is only
// set when that page actually exists.
export interface WorkItem {
  title: string;
  meta: string;
  desc: string;
  to?: string;
}
