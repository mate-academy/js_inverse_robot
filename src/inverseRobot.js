'use strict';

/*
 * @param {object} robot
 *
 * @return {object}
*/

function inverseRobot(robot) {
  const newRobot = {};
  const arrToCheck = Object.values(robot);
  const arrToCheck2 = [];
  let count = 0;

  for (const key of arrToCheck) {
    if (!arrToCheck2.includes(key)) {
      arrToCheck2.push(key);
      count++;
    }
  }

  if (count !== arrToCheck.length) {
    return null;
  }

  for (const key in robot) {
    newRobot[robot[key]] = key;
  }

  return newRobot;
}

module.exports = inverseRobot;
