'use strict';

/*
 * @param {object} robot
 *
 * @return {object}
*/

function inverseRobot(robot) {
  let counter = 0;
  const newRobot = {};

  for (const value in robot) {
    newRobot[robot[value]] = value;
    counter++;
  }

  if (Object.keys(newRobot).length !== counter) {
    return null;
  }

  return newRobot;
}

module.exports = inverseRobot;
