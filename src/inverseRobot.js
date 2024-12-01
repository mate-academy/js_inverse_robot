'use strict';

/*
 * @param {object} robot
 *
 * @return {object}
*/

function inverseRobot(robot) {
  const reversePropRobot = {};

  for (const key in robot) {
    const newKeys = robot[key];

    if (Object.keys(reversePropRobot).includes(newKeys)) {
      return null;
    }

    reversePropRobot[newKeys] = key;
  }

  return reversePropRobot;
}

module.exports = inverseRobot;
