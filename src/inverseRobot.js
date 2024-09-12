'use strict';

/*
 * @param {object} robot
 *
 * @return {object}
*/

function inverseRobot(robot) {
  const copyRobot = {};

  for (const key in robot) {
    if (copyRobot[ robot[key] ] === undefined) {
      copyRobot[ robot[key] ] = key;
    } else {
      return null;
    }
  }

  return copyRobot;
}

module.exports = inverseRobot;
