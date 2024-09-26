'use strict';

/*
 * @param {object} robot
 *
 * @return {object}
*/

function inverseRobot(robot) {
  const key = Object.keys(robot);
  const value = Object.values(robot);
  const obj = {};

  const set = new Set(value);
  const array = [...set];

  if (array.length !== value.length) {
    return null;
  }

  for (let i = 0; i < key.length; i++) {
    obj[value[i]] = key[i];
  }

  return obj;
}

module.exports = inverseRobot;
