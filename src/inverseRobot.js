'use strict';

/*
 * @param {object} robot
 *
 * @return {object}
*/

function inverseRobot(robot) {
  let arr = [];
  const newRobot = {};

  arr = Object.values(robot);

  for (let i = 0; i < arr.length; i++) {
    if (arr[i] === arr[i + 1]) {
      return null;
    }
  }

  for (const key in robot) {
    newRobot[robot[key]] = key;
  }

  return newRobot;
}

module.exports = inverseRobot;
