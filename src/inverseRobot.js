'use strict';

/*
 * @param {object} robot
 *
 * @return {object}
*/

function inverseRobot(robot) {
  const newrobot = {};

  for (const key in robot) {
    newrobot[robot[key]] = key;
  }

  if (Object.keys(newrobot).length !== Object.keys(robot).length) {
    return null;
  }

  return newrobot;
}

module.exports = inverseRobot;
