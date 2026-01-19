import { predictCreationDate } from '@/helpers/creation-date';
import { initData } from '@tma.js/sdk-react';
import type { FC } from 'react';

export const IndexPage: FC = () => {
  initData.restore();
  const telegramId = initData.user()?.id;
  const creationdate = predictCreationDate(telegramId as number);
  console.log(creationdate);

  return (
    <div>
      <p>telegram id is {telegramId}</p>
      <p> {creationdate[1].toString()}</p>
    </div>
  );
};
