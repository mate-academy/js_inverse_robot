'use strict';

/*
 * @param {object} robot
 *
 * @return {object}
*/

function inverseRobot(robot) {
  const newRobot = {};
  const arr = [];

  for (const key of Object.keys(robot)) {
    const value = robot[key];

    if (arr.includes(value)) {
      return null;
    }
    newRobot[value] = key;
    arr.push(robot[key]);
  }

  return newRobot;
}

module.exports = inverseRobot;
