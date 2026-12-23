import { StatusEnum, type Status } from "@flowmind/shared";

export const calculateStatus = (statuses: Status[]): Status => {
  if (statuses.length === 0 || statuses.every((status) => status === StatusEnum.TODO)) {
    return StatusEnum.TODO;
  }
  if (statuses.every((status) => status === StatusEnum.DONE)) {
    return StatusEnum.DONE;
  }
  if (statuses.includes(StatusEnum.BLOCKED)) {
    return StatusEnum.BLOCKED;
  }
  return StatusEnum.IN_PROGRESS;
};
