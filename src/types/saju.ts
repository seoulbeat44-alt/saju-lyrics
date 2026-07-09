export type Gender = "male" | "female";

export interface SajuFormData {
  year: number;
  month: number;
  day: number;
  hour?: number;
  minute?: number;
  gender: Gender;
  knowsBirthTime: boolean;
}

export interface SajuFormInput {
  year: string;
  month: string;
  day: string;
  hour: string;
  minute: string;
  gender: Gender | "";
  knowsBirthTime: boolean;
}

export const initialFormInput: SajuFormInput = {
  year: "",
  month: "",
  day: "",
  hour: "",
  minute: "",
  gender: "",
  knowsBirthTime: false,
};

export function parseFormInput(input: SajuFormInput): SajuFormData | null {
  const year = Number(input.year);
  const month = Number(input.month);
  const day = Number(input.day);

  if (!year || !month || !day || !input.gender) {
    return null;
  }

  const data: SajuFormData = {
    year,
    month,
    day,
    gender: input.gender,
    knowsBirthTime: input.knowsBirthTime,
  };

  if (input.knowsBirthTime) {
    const hour = Number(input.hour);
    const minute = Number(input.minute);

    if (Number.isNaN(hour) || Number.isNaN(minute)) {
      return null;
    }

    data.hour = hour;
    data.minute = minute;
  }

  return data;
}
