'use strict';

/*
 * @param {object} robot
 *
 * @return {object}
*/

function inverseRobot(robot) {
  const newRobot = {};
  const arr = Object.values(robot);

  for (let i = 0; i < arr.length; i++) {
    if (i !== arr.lastIndexOf(arr[i])) {
      return null;
    }
  }

  let a = '';

  for (const key in robot) {
    a = robot[key];
    newRobot[a] = key;
  }

  return newRobot;
}

module.exports = inverseRobot;
