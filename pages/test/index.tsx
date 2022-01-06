import PageWithLayoutType from '../../types/pageWithLayout';
import MainLayout from '../../layouts/mainLayout';
import { DragEvent, useEffect, useState } from 'react';
import { InputText } from 'primereact/inputtext';
import FileToUpload from '../../components/equipments/utilities/FileToUpload';
import { useSession } from 'next-auth/client';
import { ProgressBar } from 'primereact/progressbar';

const VIDEO = "0";
const IMG_GIFT = "1";
const IMG_MAIN = "2";
const IMG_MIN = "3";
const ONLY_DATA = "4";
const token = "eyJ0eXAiOiJKV1QiLCJhbGciOiJIUzI1NiJ9.eyJpc3MiOiJodHRwczpcL1wvdGVjay1wcnVlYmEtdjIucmVsZW5nY29ycC5jb21cL2FwaVwvbG9naW4iLCJpYXQiOjE2NDA4NzAxNjQsImV4cCI6MTY0MDg3Mzc2NCwibmJmIjoxNjQwODcwMTY0LCJqdGkiOiIwRkZCMzQ3Zk1jYWZpMG5PIiwic3ViIjoyLCJwcnYiOiIyM2JkNWM4OTQ5ZjYwMGFkYjM5ZTcwMWM0MDA4NzJkYjdhNTk3NmY3IiwiaWQiOjIsIm5hbWUiOiJ1c3VhcmlvIGFkbWluaXN0cmFkb3IiLCJlbWFpbCI6ImFkbWluQGFkbWluLmNvbSIsInJvbGVzIjpbeyJzbHVnIjoiYWRtaW4iLCJmdWxsLWFjY2VzcyI6MH1dfQ.B-8YqK15EYfNpwW2ZnyQxFj-yImWWAJhRBCN25i7zRQ"

const TestInteractivo: React.FunctionComponent = () => {

  return (
    <div>
    </div>
  )
}

(TestInteractivo as PageWithLayoutType).layout = MainLayout;
export default TestInteractivo
