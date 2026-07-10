export type Gender = "male" | "female";
export type CalendarType = "solar" | "lunar";

export interface SajuFormData {
  year: number;
  month: number;
  day: number;
  calendarType: CalendarType;
  hour?: number;
  minute?: number;
  gender: Gender;
  knowsBirthTime: boolean;
}

export interface SajuFormInput {
  year: string;
  month: string;
  day: string;
  calendarType: CalendarType;
  hour: string;
  minute: string;
  gender: Gender | "";
  knowsBirthTime: boolean;
}

export const initialFormInput: SajuFormInput = {
  year: "",
  month: "",
  day: "",
  calendarType: "solar",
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
    calendarType: input.calendarType,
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
