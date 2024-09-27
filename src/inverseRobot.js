'use strict';

/*
 * @param {object} robot
 *
 * @return {object}
*/

function inverseRobot(robot) {
  const arr = [];

  for (const key in robot) {
    if (arr.includes(robot[key])) {
      return null;
    }
    arr.push(robot[key]);
  }

  for (const key in robot) {
    robot[robot[key]] = key;
    delete robot[key];
  }

  return robot;
}

module.exports = inverseRobot;
