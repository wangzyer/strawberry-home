/*
 * 计算倒计时
 * @param endTimeStamp
 * @param nowTimeStamp
 * @returns
 */
export function calcTimeCountDown(
  endTimeStamp: number,
  nowTimeStamp: number = Date.now(),
) {
  const lag = Math.floor((endTimeStamp - nowTimeStamp) / 1000);
  if (!lag || lag < 0) {
    return { isEnd: true, timeArray: [0, 0, 0, 0, 0] };
  }
  const millisecond = Math.floor((endTimeStamp - nowTimeStamp) % 1000);
  const second = Math.floor(lag % 60);
  const minute = Math.floor((lag / 60) % 60);
  const hour = Math.floor((lag / 3600) % 24);
  const day = Math.floor(lag / 3600 / 24);
  return {
    isEnd: endTimeStamp <= nowTimeStamp,
    timeArray: [day, hour, minute, second, millisecond],
  };
}
/*
 * 计算已过时间
 * @param startTimeStamp
 * @param nowTimeStamp
 * @returns
 */
export function calcTime(
  startTimeStamp: number,
  nowTimeStamp: number = Date.now(),
) {
  const lag = Math.floor((nowTimeStamp - startTimeStamp) / 1000);
  if (!lag || lag < 0) {
    return { isEnd: true, timeArray: [0, 0, 0, 0, 0] };
  }
  const millisecond = Math.floor((nowTimeStamp - startTimeStamp) % 1000);
  const second = Math.floor(lag % 60);
  const minute = Math.floor((lag / 60) % 60);
  const hour = Math.floor((lag / 3600) % 24);
  const day = Math.floor(lag / 3600 / 24);

  return {
    timeArray: [day, hour, minute, second, millisecond],
  };
}
