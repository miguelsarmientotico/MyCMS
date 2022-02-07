import moment from 'moment';
export function getTimeZone() {
    const timezone = Intl.DateTimeFormat().resolvedOptions().timeZone;
    return timezone;
    // return "America/Santiago"
}

export function toStringBegindDateExamLocal(exam: any) {
    return toStringUtcDateToLocalDate(exam.begind_date)
}
export function toStringEndDateExamLocal(exam: any) {
    return toStringUtcDateToLocalDate(exam.end_date)
}

export function begindDateExamLocal(exam: any) {
    return utcDateToLocalDate(exam.begind_date)
}
export function endDateExamLocal(exam: any) {
    return utcDateToLocalDate(exam.end_date)
}

function utcDateToLocalDate(date_utc: any) {
    let utc = moment.utc(date_utc, 'YYYY-MM-DD HH:mm');
    return moment.utc(utc).local().format("YYYY-MM-DD HH:mm");
}

function toStringUtcDateToLocalDate(date_utc: any) {
    let utc = moment.utc(date_utc, 'YYYY-MM-DD HH:mm');
    return moment.utc(utc).local().format("DD/MM/YYYY HH:mm");
}



