'use strict';

/*
 * @param {object} robot
 *
 * @return {object}
*/

function inverseRobot(robot) {
  const countKeysRobot = Object.entries(robot).length;

  if (countKeysRobot === 0) {
    return robot;
  }

  const newRobot = {};

  for (const key in robot) {
    newRobot[robot[key]] = key;
  };

  const countKeysNewRobot = Object.keys(newRobot).length;

  if (countKeysRobot !== countKeysNewRobot) {
    return null;
  } else {
    return newRobot;
  }
}

module.exports = inverseRobot;
